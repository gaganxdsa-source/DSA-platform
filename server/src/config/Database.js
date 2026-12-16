import mongoose from 'mongoose';

/** Owns the MongoDB connection lifecycle. */
export class Database {
  constructor(uri, logger) {
    this.uri = uri;
    this.logger = logger;
  }

  async connect() {
    mongoose.set('strictQuery', true);
    try {
      await mongoose.connect(this.uri, { serverSelectionTimeoutMS: 5000 });
      this.logger.info('MongoDB connected');
      // Brings indexes up to date (progress is now unique per user, not just per item).
      await mongoose.syncIndexes();
    } catch (error) {
      // The connection string can hold a password, so it is never printed.
      this.logger.error('Cannot reach MongoDB. Check MONGO_URI (locally: brew services start mongodb-community).');
      throw error;
    }
  }

  async disconnect() {
    await mongoose.disconnect();
  }
}
