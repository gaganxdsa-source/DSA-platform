import { BaseRoute } from '../core/BaseRoute.js';

export class ScreenshotRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.post('/', this.controller.add);
    this.get('/:id/image', this.controller.image);
    this.delete('/:id', this.controller.remove);
  }
}
