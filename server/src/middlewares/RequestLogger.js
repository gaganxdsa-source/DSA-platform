/** Logs one line per finished request. */
export class RequestLogger {
  constructor(logger) {
    this.logger = logger;
  }

  middleware() {
    return (req, res, next) => {
      const startedAt = Date.now();
      res.on('finish', () => {
        this.logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - startedAt}ms`);
      });
      next();
    };
  }
}
