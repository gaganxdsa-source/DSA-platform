import { BaseRepository } from '../core/BaseRepository.js';
import { User } from '../models/User.js';

export class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  findByEmail(email) {
    return this.findOne({ email });
  }

  touchLogin(id) {
    return this.updateOne({ _id: id }, { $set: { lastLoginAt: new Date() } });
  }
}
