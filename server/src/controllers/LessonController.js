import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';

export class LessonController extends BaseController {
  constructor(lessonService) {
    super();
    this.lessonService = lessonService;
  }

  async list(req, res) {
    this.ok(res, await this.lessonService.listGrouped());
  }

  async toggle(req, res) {
    Validator.requireFields(req.body, ['done']);
    this.ok(res, await this.lessonService.setDone(req.params.key, req.body.done));
  }
}
