import { appConfig } from './config/AppConfig.js';
import { Database } from './config/Database.js';
import { Container } from './Container.js';
import { App } from './App.js';
import { Logger } from './utils/Logger.js';

/** Bootstraps the whole backend: connect, seed on first run, listen. */
class Server {
  constructor(config) {
    this.config = config;
    this.logger = new Logger('server');
    this.database = new Database(config.mongoUri, this.logger);
  }

  async start() {
    await this.database.connect();

    const container = new Container(this.config, this.logger);
    if (await container.seedService.seedIfEmpty()) {
      this.logger.info('First run: study content loaded into MongoDB');
    }

    const app = new App(container, this.logger);
    await app.listen(this.config.port, this.config.host);
    this.logger.info(`API ready on http://localhost:${this.config.port}/api`);
  }
}

new Server(appConfig).start().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
