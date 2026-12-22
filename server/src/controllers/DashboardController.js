import { BaseController } from '../core/BaseController.js';

export class DashboardController extends BaseController {
  constructor(dashboardService) {
    super();
    this.dashboardService = dashboardService;
  }

  async show(req, res) {
    this.ok(res, await this.dashboardService.build());
  }
}
