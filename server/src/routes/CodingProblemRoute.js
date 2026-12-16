import { BaseRoute } from '../core/BaseRoute.js';

export class CodingProblemRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.get('/:slug', this.controller.show);
    this.put('/:slug/progress', this.controller.updateProgress);
  }
}
