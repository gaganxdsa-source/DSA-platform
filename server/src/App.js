import fs from 'node:fs';
import path from 'node:path';
import cors from 'cors';
import helmet from 'helmet';
import express from 'express';
import { ApiRouter } from './routes/ApiRouter.js';
import { ErrorHandler } from './middlewares/ErrorHandler.js';
import { RequestLogger } from './middlewares/RequestLogger.js';

/** Builds the Express application. Knows nothing about the database or the port. */
export class App {
  constructor(container, logger) {
    this.container = container;
    this.logger = logger;
    this.config = container.config;
    this.express = express();
    this.errorHandler = new ErrorHandler(logger);
    this.configureMiddleware();
    this.configureRoutes();
    this.configureClientServing();
    this.configureErrorHandling();
  }

  configureMiddleware() {
    // Behind Render's proxy: trust it so secure cookies and rate limits see the real client.
    if (this.config.isProduction) this.express.set('trust proxy', 1);
    this.express.use(helmet({
        contentSecurityPolicy: false,
        crossOriginResourcePolicy: { policy: 'same-site' },
        // YouTube's embedded player refuses to play (error 153) when the page sends no referrer.
        referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
      }));
    this.express.use(cors({ origin: this.config.clientOrigins, credentials: true }));
    this.express.use(express.json({ limit: '1mb' }));
    this.express.use(new RequestLogger(this.logger).middleware());
  }

  configureRoutes() {
    this.express.use('/api', new ApiRouter(this.container).router);
  }

  /** After `npm run build`, the API also serves the React app on one port. */
  configureClientServing() {
    const distPath = this.config.clientDistPath;
    if (!fs.existsSync(distPath)) return;
    this.express.use(express.static(distPath));
    this.express.use((req, res, next) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
      return res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  configureErrorHandling() {
    this.express.use('/api', this.errorHandler.notFound());
    this.express.use(this.errorHandler.middleware());
  }

  listen(port, host) {
    return new Promise((resolve) => {
      const server = this.express.listen(port, host, () => resolve(server));
    });
  }
}
