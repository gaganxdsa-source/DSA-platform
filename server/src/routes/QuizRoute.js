import { BaseRoute } from '../core/BaseRoute.js';

export class QuizRoute extends BaseRoute {
  registerRoutes() {
    this.post('/start', this.controller.start);
    this.post('/check', this.controller.check);
    this.post('/submit', this.controller.submit);
    this.get('/history', this.controller.history);
    this.get('/stats', this.controller.stats);
  }
}
