import { BaseRoute } from '../core/BaseRoute.js';

export class TopicRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.get('/:slug', this.controller.show);
  }
}
