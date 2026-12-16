/**
 * Controllers translate HTTP <-> service calls and nothing else.
 * `handle` wraps an async method so thrown errors reach the ErrorHandler.
 */
export class BaseController {
  handle(method) {
    return async (req, res, next) => {
      try {
        await method.call(this, req, res, next);
      } catch (error) {
        next(error);
      }
    };
  }

  ok(res, data, status = 200) {
    res.status(status).json({ success: true, data });
  }
}
