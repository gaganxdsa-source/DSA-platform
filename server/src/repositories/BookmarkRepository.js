import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { Bookmark } from '../models/Bookmark.js';

export class BookmarkRepository extends UserScopedRepository {
  constructor() {
    super(Bookmark);
  }

  findNewestFirst() {
    return this.findAll({}, { sort: { createdAt: -1 } });
  }

  /** Saves the bookmark, or does nothing if it is already there. */
  save(fields) {
    const { trackId, sectionKey, ...details } = fields;
    return this.updateOne({ trackId, sectionKey }, { $setOnInsert: details }, { upsert: true });
  }

  remove(trackId, sectionKey) {
    return this.model.deleteOne({ trackId, sectionKey, ...this.scope() });
  }
}
