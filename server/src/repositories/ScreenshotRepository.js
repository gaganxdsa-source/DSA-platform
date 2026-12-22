import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { Screenshot } from '../models/Screenshot.js';

export class ScreenshotRepository extends UserScopedRepository {
  constructor() {
    super(Screenshot);
  }

  /** The list never carries the image bytes; they are fetched one at a time. */
  findNewestFirst() {
    return this.findAll({}, { sort: { createdAt: -1 }, select: '-image' });
  }

  remove(id) {
    return this.model.deleteOne({ _id: id, ...this.scope() });
  }
}
