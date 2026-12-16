import { BaseController } from '../core/BaseController.js';

export class MockExamController extends BaseController {
  constructor(mockService) {
    super();
    this.mockService = mockService;
  }

  async start(req, res) {
    this.ok(res, await this.mockService.start(req.body || {}), 201);
  }

  async finish(req, res) {
    this.ok(res, await this.mockService.finish(req.params.id, req.body || {}));
  }

  async history(req, res) {
    this.ok(res, await this.mockService.history(req.query.limit));
  }
}
