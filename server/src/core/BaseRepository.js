/**
 * Generic data-access layer. Subclasses add queries specific to one collection.
 * Services never touch Mongoose models directly; they go through repositories.
 */
export class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  findAll(filter = {}, { sort = {}, limit = 0, select = '' } = {}) {
    return this.model.find(filter).select(select).sort(sort).limit(limit).lean();
  }

  findById(id) {
    return this.model.findById(id).lean();
  }

  findOne(filter) {
    return this.model.findOne(filter).lean();
  }

  create(data) {
    return this.model.create(data);
  }

  insertMany(documents) {
    return this.model.insertMany(documents);
  }

  updateOne(filter, update, options = {}) {
    return this.model.findOneAndUpdate(filter, update, { returnDocument: 'after', ...options }).lean();
  }

  count(filter = {}) {
    return this.model.countDocuments(filter);
  }

  deleteAll() {
    return this.model.deleteMany({});
  }
}
