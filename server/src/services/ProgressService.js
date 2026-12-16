import { Validator } from '../utils/Validator.js';

const STATUSES = ['todo', 'in-progress', 'done'];

/** Reads and writes "how far am I" for problems, lessons and study tasks. */
export class ProgressService {
  constructor(progressRepository) {
    this.progressRepository = progressRepository;
  }

  async mapFor(itemType) {
    const records = await this.progressRepository.findByType(itemType);
    return new Map(records.map((record) => [record.itemKey, record]));
  }

  async countDone(itemType) {
    return this.progressRepository.count({ itemType, status: 'done' });
  }

  async record(itemType, itemKey, { status, notes }) {
    const changes = {};
    if (status !== undefined) changes.status = Validator.oneOf(status, STATUSES, 'status');
    if (notes !== undefined) changes.notes = String(notes).slice(0, 5000);
    return this.progressRepository.upsert(itemType, itemKey, changes);
  }
}
