import { BaseRepository } from '../core/BaseRepository.js';
import { StudyTask } from '../models/StudyTask.js';

export class StudyTaskRepository extends BaseRepository {
  constructor() {
    super(StudyTask);
  }

  findAllOrdered() {
    return this.findAll({}, { sort: { date: 1, order: 1 } });
  }

  findByKey(key) {
    return this.findOne({ key });
  }
}
