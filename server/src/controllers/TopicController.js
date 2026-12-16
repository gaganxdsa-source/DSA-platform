import { BaseController } from '../core/BaseController.js';

export class TopicController extends BaseController {
  constructor(topicService) {
    super();
    this.topicService = topicService;
  }

  async list(req, res) {
    this.ok(res, await this.topicService.list());
  }

  async show(req, res) {
    this.ok(res, await this.topicService.getBySlug(req.params.slug));
  }
}
