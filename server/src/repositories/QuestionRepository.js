import { BaseRepository } from '../core/BaseRepository.js';
import { Question } from '../models/Question.js';

export class QuestionRepository extends BaseRepository {
  constructor() {
    super(Question);
  }

  findRandom(filter, size) {
    return this.model.aggregate([{ $match: filter }, { $sample: { size } }]);
  }

  findByIds(ids) {
    return this.findAll({ _id: { $in: ids } });
  }

  async countByTopic() {
    const rows = await this.model.aggregate([{ $group: { _id: '$topic', count: { $sum: 1 } } }]);
    return Object.fromEntries(rows.map((row) => [row._id, row.count]));
  }
}
