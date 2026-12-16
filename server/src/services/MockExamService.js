import { NotFoundError } from '../errors/NotFoundError.js';
import { ValidationError } from '../errors/ValidationError.js';
import { Validator } from '../utils/Validator.js';

/** Marks used by the mock: mirrors the easy/medium/hard split reported by candidates. */
const MARKS = { Easy: 20, Medium: 30, Hard: 50 };

/** Simulates the 3-problem coding assessment. */
export class MockExamService {
  constructor(mockRepository, problemRepository, progressService) {
    this.mockRepository = mockRepository;
    this.problemRepository = problemRepository;
    this.progressService = progressService;
  }

  async start({ durationMin } = {}) {
    const minutes = Validator.boundedInt(durationMin, { min: 20, max: 180, fallback: 180 });
    const progress = await this.progressService.mapFor('problem');

    const picked = [];
    for (const difficulty of ['Easy', 'Medium', 'Hard']) {
      const pool = await this.problemRepository.findByDifficulty(difficulty);
      const unsolved = pool.filter((problem) => progress.get(problem.slug)?.status !== 'done');
      const candidates = unsolved.length ? unsolved : pool;
      if (!candidates.length) throw new ValidationError(`No ${difficulty} problems available`);
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];
      picked.push({
        slug: chosen.slug,
        title: chosen.title,
        difficulty,
        maxMarks: MARKS[difficulty],
      });
    }

    const session = await this.mockRepository.create({
      durationMin: minutes,
      problems: picked,
      maxScore: picked.reduce((sum, problem) => sum + problem.maxMarks, 0),
    });
    return session.toObject();
  }

  async finish(id, { results = [] }) {
    Validator.objectId(id, 'mock id');
    const session = await this.mockRepository.findById(id);
    if (!session) throw new NotFoundError('Mock session');

    const resultBySlug = new Map(results.map((result) => [result.slug, result]));
    const problems = session.problems.map((problem) => {
      const result = resultBySlug.get(problem.slug);
      return {
        ...problem,
        solved: Boolean(result?.solved),
        minutesTaken: Math.max(0, Number(result?.minutesTaken) || 0),
      };
    });
    const score = problems.filter((problem) => problem.solved).reduce((sum, problem) => sum + problem.maxMarks, 0);

    return this.mockRepository.updateOne(
      { _id: id },
      { $set: { problems, score, status: 'finished', finishedAt: new Date() } },
    );
  }

  history(limit) {
    return this.mockRepository.findRecent(Validator.boundedInt(limit, { min: 1, max: 30, fallback: 10 }));
  }
}
