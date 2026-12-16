import { BaseRepository } from '../core/BaseRepository.js';
import { Topic } from '../models/Topic.js';

export class TopicRepository extends BaseRepository {
  constructor() {
    super(Topic);
  }

  findAllOrdered() {
    return this.findAll({}, { sort: { order: 1 } });
  }

  findBySlug(slug) {
    return this.findOne({ slug });
  }
}
