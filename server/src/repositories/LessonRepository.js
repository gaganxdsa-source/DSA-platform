import { BaseRepository } from '../core/BaseRepository.js';
import { Lesson } from '../models/Lesson.js';

export class LessonRepository extends BaseRepository {
  constructor() {
    super(Lesson);
  }

  findAllOrdered() {
    return this.findAll({}, { sort: { folder: 1, order: 1 } });
  }

  findByKey(key) {
    return this.findOne({ key });
  }
}
