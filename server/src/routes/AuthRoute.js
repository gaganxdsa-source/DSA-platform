import { rateLimit } from 'express-rate-limit';
import { BaseRoute } from '../core/BaseRoute.js';

export class AuthRoute extends BaseRoute {
  registerRoutes() {
    // Slows down password guessing: 20 sign-in or sign-up attempts per 15 minutes per address.
    const limiter = rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 20,
      standardHeaders: true,
      legacyHeaders: false,
      message: { success: false, message: 'Too many attempts. Try again in a few minutes.' },
    });
    this.router.post('/register', limiter);
    this.router.post('/login', limiter);
    this.post('/register', this.controller.register);
    this.post('/login', this.controller.login);
    this.post('/logout', this.controller.logout);
    this.get('/me', this.controller.me);
  }
}
