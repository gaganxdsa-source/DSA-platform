import { NotFoundError } from '../errors/NotFoundError.js';
import { Validator } from '../utils/Validator.js';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

/** Coding practice: problem catalogue plus the student's status and notes on each. */
export class CodingProblemService {
  constructor(problemRepository, progressService) {
    this.problemRepository = problemRepository;
    this.progressService = progressService;
  }

  async list({ topic, difficulty, status } = {}) {
    const filter = {};
    if (topic) filter.topic = topic;
    if (difficulty) filter.difficulty = Validator.oneOf(difficulty, DIFFICULTIES, 'difficulty');

    const [problems, progress] = await Promise.all([
      this.problemRepository.findSummaries(filter),
      this.progressService.mapFor('problem'),
    ]);

    const merged = problems.map((problem) => ({
      ...problem,
      status: progress.get(problem.slug)?.status || 'todo',
    }));
    return status ? merged.filter((problem) => problem.status === status) : merged;
  }

  async getBySlug(slug) {
    const problem = await this.problemRepository.findBySlug(slug);
    if (!problem) throw new NotFoundError('Problem');
    const progress = (await this.progressService.mapFor('problem')).get(slug);
    const { tests = [], ...visible } = problem;
    const judgeable = tests.length + (problem.samples?.length || 0) > 0;
    return { ...visible, judgeable, status: progress?.status || 'todo', notes: progress?.notes || '' };
  }

  async updateProgress(slug, { status, notes }) {
    const exists = await this.problemRepository.findBySlug(slug);
    if (!exists) throw new NotFoundError('Problem');
    const record = await this.progressService.record('problem', slug, { status, notes });
    return { status: record.status, notes: record.notes };
  }

  async solvedBreakdown() {
    const [problems, progress] = await Promise.all([
      this.problemRepository.findSummaries(),
      this.progressService.mapFor('problem'),
    ]);

    const breakdown = {
      total: problems.length,
      solved: 0,
      byDifficulty: { Easy: { total: 0, solved: 0 }, Medium: { total: 0, solved: 0 }, Hard: { total: 0, solved: 0 } },
      byTopic: {},
    };

    for (const problem of problems) {
      const solved = progress.get(problem.slug)?.status === 'done';
      const topicRow = (breakdown.byTopic[problem.topic] ||= { total: 0, solved: 0 });
      breakdown.byDifficulty[problem.difficulty].total += 1;
      topicRow.total += 1;
      if (solved) {
        breakdown.solved += 1;
        breakdown.byDifficulty[problem.difficulty].solved += 1;
        topicRow.solved += 1;
      }
    }
    return breakdown;
  }
}
