import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';

export class QuizController extends BaseController {
  constructor(quizService) {
    super();
    this.quizService = quizService;
  }

  async start(req, res) {
    const { topics, difficulty, count } = req.body || {};
    const questions = await this.quizService.start({ topics: Array.isArray(topics) ? topics : [], difficulty, count });
    this.ok(res, questions);
  }

  async submit(req, res) {
    Validator.requireFields(req.body, ['answers']);
    this.ok(res, await this.quizService.submit(req.body), 201);
  }

  async check(req, res) {
    Validator.requireFields(req.body, ['questionId', 'selectedIndex']);
    this.ok(res, await this.quizService.check(req.body));
  }

  async history(req, res) {
    this.ok(res, await this.quizService.history(req.query.limit));
  }

  async stats(req, res) {
    this.ok(res, await this.quizService.topicStats());
  }
}
