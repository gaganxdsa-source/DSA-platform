import { UserScopedRepository } from '../core/UserScopedRepository.js';
import { MockSession } from '../models/MockSession.js';

export class MockSessionRepository extends UserScopedRepository {
  constructor() {
    super(MockSession);
  }

  findRecent(limit) {
    return this.findAll({}, { sort: { createdAt: -1 }, limit });
  }
}
