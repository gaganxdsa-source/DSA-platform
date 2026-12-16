import { spawn } from 'node:child_process';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { ValidationError } from '../errors/ValidationError.js';

const MAX_OUTPUT_BYTES = 1_000_000;
const MAX_CODE_CHARS = 60_000;

/** How each supported language is compiled and started. */
const LANGUAGES = {
  python: { file: 'main.py', compile: null, run: () => ['python3', ['-B', 'main.py']] },
  java: {
    file: 'Main.java',
    compile: () => ['javac', ['Main.java']],
    run: () => ['java', ['-Xss256m', '-Xmx512m', '-XX:+UseSerialGC', 'Main']],
  },
  cpp: {
    file: 'main.cpp',
    compile: () => ['g++', ['-std=c++17', '-O2', '-o', 'main', 'main.cpp']],
    run: () => ['./main', []],
  },
};

/** Spawns a process, feeds it stdin and enforces a time and output limit. */
class ProcessRunner {
  static exec(command, args, { cwd, stdin = '', timeoutMs }) {
    return new Promise((resolve) => {
      const started = Date.now();
      let stdout = '';
      let stderr = '';
      let status = 'ok';
      let settled = false;

      const child = spawn(command, args, { cwd, env: { PATH: process.env.PATH, HOME: process.env.HOME, LANG: 'en_US.UTF-8' } });

      const finish = (exitCode) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (status === 'ok' && exitCode !== 0) status = 'runtime_error';
        resolve({ status, exitCode, stdout, stderr: stderr.slice(0, 4000), timeMs: Date.now() - started });
      };

      const timer = setTimeout(() => {
        status = 'timeout';
        child.kill('SIGKILL');
      }, timeoutMs);

      child.stdout.on('data', (chunk) => {
        if (stdout.length < MAX_OUTPUT_BYTES) stdout += chunk;
        else if (status === 'ok') {
          status = 'output_limit';
          child.kill('SIGKILL');
        }
      });
      child.stderr.on('data', (chunk) => {
        if (stderr.length < 8000) stderr += chunk;
      });
      child.on('error', (error) => {
        stderr += error.message;
        status = 'runtime_error';
        finish(1);
      });
      child.on('close', (code) => finish(code));
      child.stdin.on('error', () => {});
      child.stdin.end(stdin);
    });
  }
}

/** A compiled (or ready to interpret) program that can be run many times. */
export class PreparedProgram {
  constructor(dir, language) {
    this.dir = dir;
    this.language = language;
  }

  run(stdin, timeoutMs = 5000) {
    const [command, args] = LANGUAGES[this.language].run();
    return ProcessRunner.exec(command, args, { cwd: this.dir, stdin, timeoutMs });
  }

  dispose() {
    return rm(this.dir, { recursive: true, force: true });
  }
}

/** Compiles and runs student code in a throwaway folder. Local use only. */
export class CodeRunnerService {
  static get languages() {
    return Object.keys(LANGUAGES);
  }

  /** Returns { program } on success or { compileError } if compiling failed. */
  async prepare(language, code) {
    if (!LANGUAGES[language]) throw new ValidationError(`language must be one of: ${CodeRunnerService.languages.join(', ')}`);
    if (typeof code !== 'string' || !code.trim()) throw new ValidationError('Write some code first');
    if (code.length > MAX_CODE_CHARS) throw new ValidationError('Code is too long');

    const spec = LANGUAGES[language];
    const dir = await mkdtemp(path.join(os.tmpdir(), 'infosys-run-'));
    await writeFile(path.join(dir, spec.file), code);
    const program = new PreparedProgram(dir, language);

    if (spec.compile) {
      const [command, args] = spec.compile();
      const result = await ProcessRunner.exec(command, args, { cwd: dir, timeoutMs: 30_000 });
      if (result.status !== 'ok') {
        await program.dispose();
        return { compileError: (result.stderr || result.stdout || 'Compilation failed').trim() };
      }
    }
    return { program };
  }

  /** One-off run with custom input, used by the "Run" button. */
  async run(language, code, stdin = '') {
    const { program, compileError } = await this.prepare(language, code);
    if (compileError) return { status: 'compile_error', stdout: '', stderr: compileError, timeMs: 0 };
    try {
      return await program.run(String(stdin).slice(0, 100_000));
    } finally {
      await program.dispose();
    }
  }
}
