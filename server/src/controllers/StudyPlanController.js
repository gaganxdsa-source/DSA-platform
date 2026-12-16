import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';

export class StudyPlanController extends BaseController {
  constructor(planService) {
    super();
    this.planService = planService;
  }

  async show(req, res) {
    this.ok(res, await this.planService.getPlan());
  }

  async toggleTask(req, res) {
    Validator.requireFields(req.body, ['done']);
    this.ok(res, await this.planService.setTaskDone(req.params.key, req.body.done));
  }
}
