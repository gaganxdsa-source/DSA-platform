import { topics } from '../seed/data/topics.data.js';
import { questions } from '../seed/data/questions.data.js';
import { flashcards } from '../seed/data/flashcards.data.js';
import { problems } from '../seed/data/problems.data.js';
import { studyTasks } from '../seed/data/plan.data.js';
import { lessons } from '../seed/data/lessons.data.js';
import { challenges, dsaChallenges } from '../seed/data/challenges/index.js';
import { pathSteps, dsaSteps } from '../seed/data/path/index.js';
import { dsaTracks } from '../seed/data/path/dsa.tracks.js';
import { simpleExplanations } from '../seed/data/simple.data.js';

/** Loads the built-in study content. Safe to run repeatedly; progress is kept unless told otherwise. */
export class SeedService {
  constructor({ topicRepository, questionRepository, flashcardRepository, problemRepository, taskRepository, lessonRepository, progressRepository, stepRepository, challengeBuilder, attemptRepository, mockRepository, logger }) {
    this.topicRepository = topicRepository;
    this.questionRepository = questionRepository;
    this.flashcardRepository = flashcardRepository;
    this.problemRepository = problemRepository;
    this.taskRepository = taskRepository;
    this.lessonRepository = lessonRepository;
    this.progressRepository = progressRepository;
    this.stepRepository = stepRepository;
    this.challengeBuilder = challengeBuilder;
    this.attemptRepository = attemptRepository;
    this.mockRepository = mockRepository;
    this.logger = logger;
  }

  async seedIfEmpty() {
    if ((await this.topicRepository.count()) > 0) return false;
    await this.run();
    return true;
  }

  async run({ resetProgress = false } = {}) {
    const challengeDocuments = await this.challengeBuilder.buildAll([...challenges, ...dsaChallenges]);

    await Promise.all([
      this.stepRepository.deleteAll(),
      this.topicRepository.deleteAll(),
      this.questionRepository.deleteAll(),
      this.problemRepository.deleteAll(),
      this.taskRepository.deleteAll(),
      this.lessonRepository.deleteAll(),
    ]);

    await this.#reseedFlashcards(resetProgress);

    await this.topicRepository.insertMany(topics);
    await this.questionRepository.insertMany(questions);
    const allProblems = [
      ...problems.map((problem) => ({ ...problem, simple: simpleExplanations[problem.slug] })),
      ...challengeDocuments,
    ];
    await this.problemRepository.insertMany(allProblems.map((problem, index) => ({ ...problem, order: index })));
    await this.taskRepository.insertMany(studyTasks);
    const lessonDocuments = this.#buildLessons();
    await this.lessonRepository.insertMany(lessonDocuments);
    const stepDocuments = this.#buildSteps(lessonDocuments);
    this.#checkChallengeLinks(stepDocuments, allProblems);
    await this.stepRepository.insertMany(stepDocuments);

    if (resetProgress) {
      await Promise.all([
        this.progressRepository.deleteAllProgress(),
        this.attemptRepository.deleteAll(),
        this.mockRepository.deleteAll(),
      ]);
    }

    this.logger.info(
      `Seeded ${topics.length} topics, ${questions.length} MCQs, ${flashcards.length} flashcards, ` +
        `${allProblems.length} coding problems (${challengeDocuments.length} runnable), ${pathSteps.length} master steps, ${dsaSteps.length} topic steps, ${studyTasks.length} plan tasks, ${lessons.length} course items`,
    );
  }

  /** Keeps spaced-repetition state for cards that still exist after a reseed. */
  async #reseedFlashcards(resetProgress) {
    const existing = resetProgress ? [] : await this.flashcardRepository.findAll();
    const stateByKey = new Map(existing.map((card) => [card.key, card]));
    await this.flashcardRepository.deleteAll();

    const documents = flashcards.map((card, index) => {
      const key = `${card.topic}-${index + 1}`;
      const previous = stateByKey.get(key);
      return {
        ...card,
        key,
        ...(previous && previous.front === card.front && previous.reviews
          ? { box: previous.box, nextReviewAt: previous.nextReviewAt, reviews: previous.reviews, lapses: previous.lapses }
          : {}),
      };
    });
    await this.flashcardRepository.insertMany(documents);
  }

  #buildLessons() {
    const counters = {};
    return lessons.map(([folder, title, kind = 'video', zip, file]) => {
      counters[folder] = (counters[folder] || 0) + 1;
      const slug = folder.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { key: `${slug}-${counters[folder]}`, folder, title, kind, zip, file, order: counters[folder] };
    });
  }

  /**
   * Steps name lessons by title; store the lesson key so the app can look them up.
   * A watch entry is [title, focus] (folder comes from the track) or [title, focus, folder].
   */
  #buildSteps(lessonDocuments) {
    const folderOf = { recursion: 'Recursion', backtracking: 'Backtracking', dp: 'Dynamic Programming' };
    for (const track of dsaTracks) folderOf[track.id] = track.folder;
    return [...pathSteps, ...dsaSteps].map((step) => ({
      ...step,
      watch: (step.watch || []).map(([title, focus, folder]) => {
        const lesson = lessonDocuments.find((item) => item.folder === (folder || folderOf[step.track]) && item.title === title);
        if (!lesson) throw new Error(`Step ${step.slug} watches an unknown lesson: ${title}`);
        return { lessonKey: lesson.key, focus };
      }),
    }));
  }

  /** A typo in a challenge slug would silently hide a problem, so stop the seed instead. */
  #checkChallengeLinks(stepDocuments, allProblems) {
    const known = new Set(allProblems.map((problem) => problem.slug));
    const slugs = new Set();
    for (const step of stepDocuments) {
      if (slugs.has(step.slug)) throw new Error(`Duplicate step slug: ${step.slug}`);
      slugs.add(step.slug);
      for (const challenge of step.challenges || []) {
        if (!known.has(challenge)) throw new Error(`Step ${step.slug} lists an unknown problem: ${challenge}`);
      }
    }
  }
}
