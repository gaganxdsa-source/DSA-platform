import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { ProgressRecord } from '../models/ProgressRecord.js';

export class ProgressRepository extends UserScopedRepository {
  constructor() {
    super(ProgressRecord);
  }

  findByType(itemType) {
    return this.findAll({ itemType });
  }

  upsert(itemType, itemKey, changes) {
    return this.updateOne({ itemType, itemKey }, { $set: changes }, { upsert: true, setDefaultsOnInsert: true });
  }

  deleteAllProgress() {
    return this.deleteAll();
  }
}
