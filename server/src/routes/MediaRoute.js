import { BaseRoute } from '../core/BaseRoute.js';

export class MediaRoute extends BaseRoute {
  registerRoutes() {
    this.get('/:key/prepare', this.controller.prepare);
    this.get('/:key', this.controller.stream);
  }
}
