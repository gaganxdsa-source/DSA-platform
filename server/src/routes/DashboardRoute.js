import { BaseRoute } from '../core/BaseRoute.js';

export class DashboardRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.show);
    this.get('/exam', this.controller.exam);
  }
}
