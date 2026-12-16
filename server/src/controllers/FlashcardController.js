import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';

export class FlashcardController extends BaseController {
  constructor(flashcardService) {
    super();
    this.flashcardService = flashcardService;
  }

  async list(req, res) {
    const topics = Validator.csv(req.query.topics);
    const data =
      req.query.due === 'true'
        ? await this.flashcardService.listDue({ topics, limit: req.query.limit })
        : await this.flashcardService.listAll(topics);
    this.ok(res, data);
  }

  async stats(req, res) {
    this.ok(res, await this.flashcardService.stats());
  }

  async review(req, res) {
    Validator.requireFields(req.body, ['rating']);
    this.ok(res, await this.flashcardService.review(req.params.id, req.body.rating));
  }
}
