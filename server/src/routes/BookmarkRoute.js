import { BaseRoute } from '../core/BaseRoute.js';

export class BookmarkRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.put('/', this.controller.set);
  }
}
