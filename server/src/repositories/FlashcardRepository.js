import { BaseRepository } from '../core/BaseRepository.js';
import { Flashcard } from '../models/Flashcard.js';

export class FlashcardRepository extends BaseRepository {
  constructor() {
    super(Flashcard);
  }

  findDue(topics, now = new Date()) {
    const filter = { nextReviewAt: { $lte: now } };
    if (topics.length) filter.topic = { $in: topics };
    return this.findAll(filter, { sort: { box: 1, nextReviewAt: 1 } });
  }

  countDue(now = new Date()) {
    return this.count({ nextReviewAt: { $lte: now } });
  }

  async boxCounts() {
    const rows = await this.model.aggregate([{ $group: { _id: '$box', count: { $sum: 1 } } }]);
    return Object.fromEntries(rows.map((row) => [row._id, row.count]));
  }
}
