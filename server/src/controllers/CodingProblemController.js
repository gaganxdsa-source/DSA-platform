import { BaseController } from '../core/BaseController.js';

export class CodingProblemController extends BaseController {
  constructor(problemService) {
    super();
    this.problemService = problemService;
  }

  async list(req, res) {
    const { topic, difficulty, status } = req.query;
    this.ok(res, await this.problemService.list({ topic, difficulty, status }));
  }

  async show(req, res) {
    this.ok(res, await this.problemService.getBySlug(req.params.slug));
  }

  async updateProgress(req, res) {
    this.ok(res, await this.problemService.updateProgress(req.params.slug, req.body || {}));
  }
}
