import { BaseController } from '../core/BaseController.js';

export class DashboardController extends BaseController {
  constructor(dashboardService) {
    super();
    this.dashboardService = dashboardService;
  }

  async exam(req, res) {
    this.ok(res, this.dashboardService.exam());
  }

  async show(req, res) {
    this.ok(res, await this.dashboardService.build());
  }
}
