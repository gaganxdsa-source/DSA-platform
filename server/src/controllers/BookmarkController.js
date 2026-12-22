import { BaseController } from '../core/BaseController.js';
import { Validator } from '../utils/Validator.js';

export class BookmarkController extends BaseController {
  constructor(bookmarkService) {
    super();
    this.bookmarkService = bookmarkService;
  }

  async list(req, res) {
    this.ok(res, await this.bookmarkService.list());
  }

  async set(req, res) {
    Validator.requireFields(req.body, ['trackId', 'sectionKey', 'bookmarked']);
    this.ok(res, await this.bookmarkService.set(req.body));
  }
}
