import { BaseRepository } from '../core/BaseRepository.js';
import { LearningStep } from '../models/LearningStep.js';

export class LearningStepRepository extends BaseRepository {
  constructor() {
    super(LearningStep);
  }

  findAllOrdered() {
    return this.findAll({}, { sort: { track: 1, order: 1 } });
  }

  findBySlug(slug) {
    return this.findOne({ slug });
  }
}
