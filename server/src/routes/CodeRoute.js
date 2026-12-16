import { BaseRoute } from '../core/BaseRoute.js';

export class CodeRoute extends BaseRoute {
  registerRoutes() {
    this.get('/starters', this.controller.starters);
    this.post('/run', this.controller.run);
    this.post('/submit', this.controller.submit);
  }
}
