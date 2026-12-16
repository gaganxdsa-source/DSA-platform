import { NotFoundError } from '../errors/NotFoundError.js';
import { dsaTracks } from '../seed/data/path/dsa.tracks.js';

const MASTER_TRACKS = [
  { id: 'recursion', title: 'Recursion', tagline: 'Teach a function to call itself. The base of everything else.', colour: 'sun', group: 'master' },
  { id: 'backtracking', title: 'Backtracking', tagline: 'Try, check, undo. Recursion that explores every choice.', colour: 'coral', group: 'master' },
  { id: 'dp', title: 'Dynamic Programming', tagline: 'Recursion that remembers. Never solve the same thing twice.', colour: 'mint', group: 'master' },
];
const TOPIC_TRACKS = dsaTracks.map(({ id, title, icon, tagline, colour }) => ({ id, title, icon, tagline, colour, group: 'topics' }));
const TRACKS = [...MASTER_TRACKS, ...TOPIC_TRACKS];

/** The guided Recursion -> Backtracking -> DP path, with progress worked out from solved problems. */
export class PathService {
  constructor(stepRepository, problemRepository, lessonRepository, progressService) {
    this.stepRepository = stepRepository;
    this.problemRepository = problemRepository;
    this.lessonRepository = lessonRepository;
    this.progressService = progressService;
  }

  /** group is 'master' (Recursion, Backtracking, DP) or 'topics' (the other DSA topics). */
  async overview(group = 'master') {
    const { steps, problems, lessons, lessonProgress } = await this.#load();
    return TRACKS.filter((track) => track.group === group).map((track) => {
      const trackSteps = steps.filter((step) => step.track === track.id);
      return {
        ...track,
        stepCount: trackSteps.length,
        doneCount: trackSteps.filter((step) => step.done).length,
        steps: trackSteps.map((step) => this.#summarise(step, problems, group === 'topics')),
        sections: trackSteps.flatMap((step) => this.#sectionsOf(step, problems, lessons, lessonProgress)),
      };
    });
  }

  /**
   * A step cut into small sections for the road: one lecture each, with the practice problems that belong to it.
   * Problems are spread over the lectures in order; a step with no lectures is a single section.
   */
  #sectionsOf(step, problems, lessons, lessonProgress) {
    const challenges = step.challenges
      .map((slug) => problems.get(slug))
      .filter(Boolean)
      .map(({ slug, title, difficulty, status }) => ({ slug, title, difficulty, status }));
    const items = step.watch.length ? step.watch : [null];
    const buckets = items.map(() => []);
    challenges.forEach((challenge, j) => buckets[Math.min(items.length - 1, Math.ceil(((j + 1) * items.length) / challenges.length) - 1)].push(challenge));
    const base = { stepSlug: step.slug, stepTitle: step.title };
    return items.flatMap((item, k) => {
      const lesson = item ? lessons.get(item.lessonKey) : null;
      const lessonDone = item ? lessonProgress.get(item.lessonKey)?.status === 'done' : true;
      const parts = [];
      if (item) {
        parts.push({ ...base, key: item.lessonKey, type: 'video', title: lesson?.title || item.lessonKey, focus: item.focus, kind: lesson?.kind || 'video', lessonKey: item.lessonKey, lessonDone, challenges: [], done: step.manualDone || lessonDone });
      }
      buckets[k].forEach((challenge) => {
        parts.push({ ...base, key: `q-${challenge.slug}`, type: 'question', title: challenge.title, focus: `${challenge.difficulty} question`, kind: 'question', lessonKey: null, challenges: [challenge], done: step.manualDone || challenge.status === 'done' });
      });
      if (!item && !buckets[k].length) {
        parts.push({ ...base, key: step.slug, type: 'step', title: step.title, focus: step.goal, kind: 'step', lessonKey: null, challenges: [], done: step.manualDone });
      }
      return parts;
    });
  }

  /** The short form of a step. Topic steps also carry what the road map card shows: goal, tip and problems. */
  #summarise(step, problems, withRoadDetail) {
    const { slug, title, level, order, done, solved, total } = step;
    const summary = { slug, title, level, order, done, solved, total };
    if (!withRoadDetail) return summary;
    const tip = (step.blocks || []).find((block) => block.type === 'tip');
    return {
      ...summary,
      goal: step.goal,
      tip: tip ? tip.text : '',
      challenges: step.challenges
        .map((challengeSlug) => problems.get(challengeSlug))
        .filter(Boolean)
        .map(({ slug: problemSlug, title: problemTitle, difficulty, status }) => ({ slug: problemSlug, title: problemTitle, difficulty, status })),
    };
  }

  async getStep(slug) {
    const step = await this.stepRepository.findBySlug(slug);
    if (!step) throw new NotFoundError('Step');
    const { steps, problems, lessons, lessonProgress } = await this.#load();
    const siblings = steps.filter((candidate) => candidate.track === step.track);
    const index = siblings.findIndex((candidate) => candidate.slug === slug);
    const detail = siblings[index];

    return {
      ...step,
      done: detail.done,
      manualDone: detail.manualDone,
      track: TRACKS.find((track) => track.id === step.track),
      position: index + 1,
      stepCount: siblings.length,
      previous: siblings[index - 1] ? { slug: siblings[index - 1].slug, title: siblings[index - 1].title } : null,
      next: siblings[index + 1] ? { slug: siblings[index + 1].slug, title: siblings[index + 1].title } : null,
      watch: step.watch.map((item) => {
        const lesson = lessons.get(item.lessonKey);
        return { ...item, title: lesson?.title || item.lessonKey, kind: lesson?.kind || 'video', done: lessonProgress.get(item.lessonKey)?.status === 'done' };
      }),
      challenges: step.challenges.map((challengeSlug) => problems.get(challengeSlug)).filter(Boolean),
    };
  }

  async setDone(slug, done) {
    const step = await this.stepRepository.findBySlug(slug);
    if (!step) throw new NotFoundError('Step');
    await this.progressService.record('step', slug, { status: done ? 'done' : 'todo' });
    return { slug, done: Boolean(done) };
  }

  /** The dashboard card is about the master path only, so topic tracks do not change it. */
  async summary() {
    const { steps } = await this.#load();
    const master = new Set(MASTER_TRACKS.map((track) => track.id));
    const own = steps.filter((step) => master.has(step.track));
    return { total: own.length, done: own.filter((step) => step.done).length };
  }

  /** A step counts as done when ticked by hand, or when all its challenges are solved. */
  async #load() {
    const [stepDocs, problemDocs, lessonDocs, problemProgress, stepProgress, lessonProgress] = await Promise.all([
      this.stepRepository.findAllOrdered(),
      this.problemRepository.findSummaries(),
      this.lessonRepository.findAllOrdered(),
      this.progressService.mapFor('problem'),
      this.progressService.mapFor('step'),
      this.progressService.mapFor('lesson'),
    ]);

    const problems = new Map(
      problemDocs.map((problem) => [problem.slug, { ...problem, status: problemProgress.get(problem.slug)?.status || 'todo' }]),
    );
    const lessons = new Map(lessonDocs.map((lesson) => [lesson.key, lesson]));

    const steps = stepDocs.map((step) => {
      const total = step.challenges.length;
      const solved = step.challenges.filter((slug) => problems.get(slug)?.status === 'done').length;
      const manualDone = stepProgress.get(step.slug)?.status === 'done';
      return { ...step, total, solved, manualDone, done: manualDone || (total > 0 && solved === total) };
    });
    return { steps, problems, lessons, lessonProgress };
  }
}
