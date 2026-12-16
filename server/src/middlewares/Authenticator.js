import { UnauthorizedError } from '../errors/UnauthorizedError.js';
import { requestContext } from '../utils/RequestContext.js';

export const SESSION_COOKIE = 'infosys_session';

/** Reads the session cookie, and runs the rest of the request on behalf of that user. */
export class Authenticator {
  constructor(tokens, userRepository) {
    this.tokens = tokens;
    this.userRepository = userRepository;
  }

  static readCookie(header, name) {
    if (!header) return null;
    for (const part of header.split(';')) {
      const [key, ...rest] = part.trim().split('=');
      if (key === name) return decodeURIComponent(rest.join('='));
    }
    return null;
  }

  /** Express middleware: 401 unless the cookie holds a valid token for an existing user. */
  required() {
    return async (req, res, next) => {
      try {
        const userId = this.tokens.verify(Authenticator.readCookie(req.headers.cookie, SESSION_COOKIE));
        if (!userId) throw new UnauthorizedError();
        const user = await this.userRepository.findById(userId);
        if (!user) throw new UnauthorizedError();
        req.user = { id: String(user._id), name: user.name, email: user.email };
        requestContext.run(req.user, next);
      } catch (error) {
        next(error);
      }
    };
  }

  /** The user id from the cookie, when there is one (used by /auth/me). */
  userIdOf(req) {
    return this.tokens.verify(Authenticator.readCookie(req.headers.cookie, SESSION_COOKIE));
  }
}
