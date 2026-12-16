import { appConfig } from '../config/AppConfig.js';
import { Database } from '../config/Database.js';
import { Container } from '../Container.js';
import { Logger } from '../utils/Logger.js';

/** CLI entry point: `npm run seed` (keeps progress) or `npm run seed -- --reset-progress`. */
const logger = new Logger('seed');
const database = new Database(appConfig.mongoUri, logger);

try {
  await database.connect();
  const container = new Container(appConfig, logger);
  await container.seedService.run({ resetProgress: process.argv.includes('--reset-progress') });
} catch (error) {
  logger.error(error.message);
  process.exitCode = 1;
} finally {
  await database.disconnect();
}
