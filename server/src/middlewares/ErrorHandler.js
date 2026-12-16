import { AppError } from '../errors/AppError.js';

/** Converts any thrown error into a consistent JSON response. */
export class ErrorHandler {
  constructor(logger) {
    this.logger = logger;
  }

  notFound() {
    return (req, res) => {
      res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
    };
  }

  middleware() {
    // Express recognises error middleware by its 4-argument signature.
    return (error, req, res, next) => {
      void next;
      const isKnown = error instanceof AppError;
      const statusCode = isKnown ? error.statusCode : 500;
      if (!isKnown) this.logger.error(error.stack || String(error));
      res.status(statusCode).json({
        success: false,
        message: isKnown ? error.message : 'Something went wrong on the server',
        details: isKnown ? error.details : undefined,
      });
    };
  }
}
