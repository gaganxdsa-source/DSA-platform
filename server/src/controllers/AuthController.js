import { BaseController } from '../core/BaseController.js';
import { SESSION_COOKIE } from '../middlewares/Authenticator.js';

export class AuthController extends BaseController {
  constructor(authService, authenticator, tokens, secureCookies) {
    super();
    this.authService = authService;
    this.authenticator = authenticator;
    this.tokens = tokens;
    this.secureCookies = secureCookies;
  }

  #setSession(res, token) {
    res.cookie(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.secureCookies,
      maxAge: this.tokens.maxAgeMs,
      path: '/',
    });
  }

  async register(req, res) {
    const { user, token } = await this.authService.register(req.body || {});
    this.#setSession(res, token);
    this.ok(res, user, 201);
  }

  async login(req, res) {
    const { user, token } = await this.authService.login(req.body || {});
    this.#setSession(res, token);
    this.ok(res, user);
  }

  async logout(req, res) {
    res.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'lax', secure: this.secureCookies, path: '/' });
    this.ok(res, { loggedOut: true });
  }

  async me(req, res) {
    this.ok(res, await this.authService.me(this.authenticator.userIdOf(req)));
  }
}
