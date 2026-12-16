import { BaseRoute } from '../core/BaseRoute.js';

export class MockExamRoute extends BaseRoute {
  registerRoutes() {
    this.post('/start', this.controller.start);
    this.post('/:id/finish', this.controller.finish);
    this.get('/', this.controller.history);
  }
}
