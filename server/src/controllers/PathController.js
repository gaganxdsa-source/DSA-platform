import { BaseController } from '../core/BaseController.js';

export class PathController extends BaseController {
  constructor(pathService) {
    super();
    this.pathService = pathService;
  }

  async overview(req, res) {
    this.ok(res, await this.pathService.overview(req.query.group === 'topics' ? 'topics' : 'master'));
  }

  async step(req, res) {
    this.ok(res, await this.pathService.getStep(req.params.slug));
  }

  async setDone(req, res) {
    this.ok(res, await this.pathService.setDone(req.params.slug, Boolean(req.body?.done)));
  }
}
