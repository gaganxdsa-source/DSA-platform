import { BaseRepository } from '../core/BaseRepository.js';
import { CodingProblem } from '../models/CodingProblem.js';

export class CodingProblemRepository extends BaseRepository {
  constructor() {
    super(CodingProblem);
  }

  findSummaries(filter = {}) {
    return this.findAll(filter, { sort: { order: 1 }, select: 'slug title difficulty topic order' });
  }

  findBySlug(slug) {
    return this.findOne({ slug });
  }

  findByDifficulty(difficulty) {
    return this.findAll({ difficulty }, { select: 'slug title difficulty topic' });
  }
}
