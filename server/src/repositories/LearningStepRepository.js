import { BaseRepository } from '../core/BaseRepository.js';
import { LearningStep } from '../models/LearningStep.js';

export class LearningStepRepository extends BaseRepository {
  constructor() {
    super(LearningStep);
  }

  findAllOrdered() {
    return this.findAll({}, { sort: { track: 1, order: 1 } });
  }

  /** How many teaching blocks (explanations, code examples...) are stored: used to notice that the lesson text changed. */
  async countBlocks() {
    const [row] = await this.model.aggregate([{ $group: { _id: null, total: { $sum: { $size: { $ifNull: ['$blocks', []] } } } } }]);
    return row ? row.total : 0;
  }

  findBySlug(slug) {
    return this.findOne({ slug });
  }
}
