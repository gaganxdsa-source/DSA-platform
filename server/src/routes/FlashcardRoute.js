import { BaseRoute } from '../core/BaseRoute.js';

export class FlashcardRoute extends BaseRoute {
  registerRoutes() {
    this.get('/', this.controller.list);
    this.get('/stats', this.controller.stats);
    this.post('/:id/review', this.controller.review);
  }
}
