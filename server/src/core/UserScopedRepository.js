import mongoose from 'mongoose';
import { BaseRepository } from './BaseRepository.js';
import { UnauthorizedError } from '../errors/UnauthorizedError.js';
import { requestContext } from '../utils/RequestContext.js';

/**
 * A repository for data that belongs to one user (progress, quiz attempts, mocks, ...).
 * Every read and write is limited to the signed-in user automatically, so a service can
 * never see or change someone else's data. Scripts that run outside a request (the seed)
 * are not limited.
 */
export class UserScopedRepository extends BaseRepository {
  /** The filter that limits a query to the current user. */
  scope() {
    if (!requestContext.active) return {};
    const user = requestContext.userId;
    if (!user) throw new UnauthorizedError();
    return { user };
  }

  findAll(filter = {}, options = {}) {
    return super.findAll({ ...filter, ...this.scope() }, options);
  }

  findById(id) {
    return this.model.findOne({ _id: id, ...this.scope() }).lean();
  }

  findOne(filter) {
    return super.findOne({ ...filter, ...this.scope() });
  }

  create(data) {
    return super.create({ ...data, ...this.scope() });
  }

  insertMany(documents) {
    const scope = this.scope();
    return super.insertMany(documents.map((document) => ({ ...document, ...scope })));
  }

  updateOne(filter, update, options = {}) {
    return super.updateOne({ ...filter, ...this.scope() }, update, options);
  }

  count(filter = {}) {
    return super.count({ ...filter, ...this.scope() });
  }

  /** Aggregation pipelines start with a match on the current user. */
  aggregate(pipeline) {
    const scope = this.scope();
    const match = scope.user ? [{ $match: { user: new mongoose.Types.ObjectId(scope.user) } }] : [];
    return this.model.aggregate([...match, ...pipeline]);
  }

  /** Gives data that was saved before accounts existed to the first user. */
  claimUnowned(userId) {
    return this.model.updateMany({ user: { $exists: false } }, { $set: { user: userId } });
  }
}
