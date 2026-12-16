import { BaseRoute } from '../core/BaseRoute.js';

export class StudyPlanRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.show);
    this.put('/tasks/:key', this.controller.toggleTask);
  }
}
