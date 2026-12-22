import { javaSolutions } from '../seed/data/challenges/java/index.js';
import { OutputComparer } from './OutputComparer.js';

const BATCH = 6;

/**
 * Turns a hand-written challenge (statement, samples, reference solution and a list of test inputs)
 * into a stored problem. Expected outputs come from running the reference solution, and the
 * hand-written samples must agree with it, so a wrong reference or sample stops the seed.
 */
export class ChallengeBuilder {
  constructor(codeRunner) {
    this.codeRunner = codeRunner;
  }

  async build(definition) {
    const { program, compileError } = await this.codeRunner.prepare('python', definition.python);
    if (compileError) throw new Error(`[${definition.slug}] reference does not compile: ${compileError}`);

    try {
      for (const sample of definition.samples) {
        const result = await program.run(sample.input);
        if (result.status !== 'ok' || !OutputComparer.matches(result.stdout, sample.output)) {
          throw new Error(
            `[${definition.slug}] reference disagrees with sample.\nInput:\n${sample.input}\nExpected:\n${sample.output}\nGot (${result.status}):\n${result.stdout}${result.stderr}`,
          );
        }
      }

      const tests = [];
      for (let start = 0; start < definition.tests.length; start += BATCH) {
        const batch = definition.tests.slice(start, start + BATCH);
        const results = await Promise.all(batch.map((input) => program.run(input, 10_000)));
        results.forEach((result, offset) => {
          if (result.status !== 'ok') {
            throw new Error(`[${definition.slug}] reference failed on test input:\n${batch[offset]}\n${result.status} ${result.stderr}`);
          }
          tests.push({ input: batch[offset], output: OutputComparer.normalize(result.stdout) });
        });
      }

      return {
        slug: definition.slug,
        title: definition.title,
        difficulty: definition.difficulty,
        topic: definition.topic,
        statement: definition.statement,
        simple: definition.simple,
        inputFormat: definition.inputFormat,
        outputFormat: definition.outputFormat,
        constraints: definition.constraints,
        samples: definition.samples,
        tests,
        hints: definition.hints,
        approach: definition.approach,
        timeComplexity: definition.time,
        spaceComplexity: definition.space,
        solutions: { ...(javaSolutions[definition.slug] ? { java: javaSolutions[definition.slug] } : {}), python: definition.python },
        examples: [],
      };
    } finally {
      await program.dispose();
    }
  }

  async buildAll(definitions) {
    const documents = [];
    for (const definition of definitions) documents.push(await this.build(definition));
    return documents;
  }
}
