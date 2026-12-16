import { NotFoundError } from '../errors/NotFoundError.js';
import { ValidationError } from '../errors/ValidationError.js';
import { Validator } from '../utils/Validator.js';

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const MODES = ['practice', 'timed'];

/** Builds quizzes from the question bank and records the attempts. */
export class QuizService {
  constructor(questionRepository, attemptRepository, grader) {
    this.questionRepository = questionRepository;
    this.attemptRepository = attemptRepository;
    this.grader = grader;
  }

  async start({ topics = [], difficulty, count }) {
    const filter = {};
    if (topics.length) filter.topic = { $in: topics };
    if (difficulty) filter.difficulty = Validator.oneOf(difficulty, DIFFICULTIES, 'difficulty');

    const size = Validator.boundedInt(count, { min: 1, max: 60, fallback: 15 });
    const questions = await this.questionRepository.findRandom(filter, size);
    if (!questions.length) throw new ValidationError('No questions match those filters');

    return questions.map((question) => this.#toPublic(question));
  }

  async submit({ mode = 'practice', durationSec = 0, answers }) {
    Validator.array(answers, 'answers');
    if (!answers.length) throw new ValidationError('answers must not be empty');
    answers.forEach((answer) => Validator.objectId(answer.questionId, 'questionId'));
    Validator.oneOf(mode, MODES, 'mode');

    const questions = await this.questionRepository.findByIds(answers.map((answer) => answer.questionId));
    const result = this.grader.grade(questions, answers);

    const attempt = await this.attemptRepository.create({
      mode,
      topics: Object.keys(result.byTopic),
      total: result.total,
      correct: result.correct,
      durationSec: Math.max(0, Number(durationSec) || 0),
      answers: result.details.map(({ question, topic, selectedIndex, correctIndex, isCorrect, timeMs }) => ({
        question,
        topic,
        selectedIndex,
        correctIndex,
        isCorrect,
        timeMs,
      })),
    });

    return { attemptId: attempt._id, ...result };
  }

  /** Practice mode: reveal the answer for one question without recording an attempt. */
  async check({ questionId, selectedIndex }) {
    Validator.objectId(questionId, 'questionId');
    const question = await this.questionRepository.findById(questionId);
    if (!question) throw new NotFoundError('Question');
    return {
      isCorrect: selectedIndex === question.answerIndex,
      correctIndex: question.answerIndex,
      explanation: question.explanation,
    };
  }

  history(limit) {
    return this.attemptRepository.findRecent(Validator.boundedInt(limit, { min: 1, max: 50, fallback: 10 }));
  }

  async topicStats() {
    const rows = await this.attemptRepository.topicAccuracy();
    return rows.map((row) => ({
      topic: row._id,
      answered: row.answered,
      correct: row.correct,
      accuracy: row.answered ? row.correct / row.answered : 0,
    }));
  }

  async weakTopics({ minAnswered = 3, threshold = 0.7 } = {}) {
    const stats = await this.topicStats();
    return stats
      .filter((stat) => stat.answered >= minAnswered && stat.accuracy < threshold)
      .sort((a, b) => a.accuracy - b.accuracy);
  }

  #toPublic(question) {
    return {
      id: question._id,
      topic: question.topic,
      difficulty: question.difficulty,
      text: question.text,
      code: question.code,
      options: question.options,
    };
  }
}
