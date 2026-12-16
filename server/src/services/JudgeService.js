import { NotFoundError } from '../errors/NotFoundError.js';
import { ValidationError } from '../errors/ValidationError.js';
import { OutputComparer } from './OutputComparer.js';

/** Runs student code against a problem's sample and hidden tests, like the real exam platform. */
export class JudgeService {
  constructor(problemRepository, codeRunner, progressService) {
    this.problemRepository = problemRepository;
    this.codeRunner = codeRunner;
    this.progressService = progressService;
  }

  async submit(slug, language, code) {
    const problem = await this.problemRepository.findBySlug(slug);
    if (!problem) throw new NotFoundError('Problem');

    const cases = [
      ...(problem.samples || []).map((sample) => ({ ...sample, hidden: false })),
      ...(problem.tests || []).map((test) => ({ ...test, hidden: true })),
    ];
    if (!cases.length) throw new ValidationError('This problem has no judge tests yet. Use Run with your own input.');

    const { program, compileError } = await this.codeRunner.prepare(language, code);
    if (compileError) return { verdict: 'compile_error', message: compileError, passed: 0, total: cases.length, results: [] };

    const results = [];
    try {
      for (const [index, testCase] of cases.entries()) {
        results.push(await this.#runCase(program, testCase, index));
      }
    } finally {
      await program.dispose();
    }

    const passed = results.filter((result) => result.status === 'passed').length;
    const firstFailure = results.find((result) => result.status !== 'passed');
    const verdict = firstFailure ? this.#verdictFor(firstFailure.status) : 'accepted';
    await this.#saveProgress(slug, verdict, passed);
    return { verdict, passed, total: cases.length, results };
  }

  async #runCase(program, testCase, index) {
    const run = await program.run(testCase.input);
    let status = 'passed';
    if (run.status !== 'ok') status = run.status;
    else if (!OutputComparer.matches(run.stdout, testCase.output)) status = 'wrong_answer';

    const result = { index: index + 1, hidden: testCase.hidden, status, timeMs: run.timeMs };
    if (!testCase.hidden) {
      Object.assign(result, {
        input: testCase.input,
        expected: testCase.output,
        actual: run.stdout.slice(0, 4000),
        stderr: run.stderr,
      });
    } else if (status === 'runtime_error') {
      result.stderr = run.stderr;
    }
    return result;
  }

  #verdictFor(status) {
    return { wrong_answer: 'wrong_answer', timeout: 'time_limit', runtime_error: 'runtime_error', output_limit: 'wrong_answer' }[status] || 'wrong_answer';
  }

  async #saveProgress(slug, verdict, passed) {
    if (verdict === 'accepted') {
      await this.progressService.record('problem', slug, { status: 'done' });
    } else if (passed > 0) {
      const current = (await this.progressService.mapFor('problem')).get(slug);
      if (!current || current.status === 'todo') await this.progressService.record('problem', slug, { status: 'in-progress' });
    }
  }
}
