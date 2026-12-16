import { BaseRoute } from '../core/BaseRoute.js';

export class PathRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.overview);
    this.get('/steps/:slug', this.controller.step);
    this.put('/steps/:slug', this.controller.setDone);
  }
}
