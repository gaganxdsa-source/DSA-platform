import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { FlashcardState } from '../models/FlashcardState.js';

export class FlashcardStateRepository extends UserScopedRepository {
  constructor() {
    super(FlashcardState);
  }

  upsert(cardKey, state) {
    return this.updateOne({ cardKey }, { $set: state }, { upsert: true, setDefaultsOnInsert: true });
  }
}
