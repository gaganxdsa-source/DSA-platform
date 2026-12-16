import { BaseRoute } from '../core/BaseRoute.js';

export class LessonRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.put('/:key', this.controller.toggle);
  }
}
