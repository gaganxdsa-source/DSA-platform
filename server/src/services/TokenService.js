import jwt from 'jsonwebtoken';

/** Creates and checks the signed login token that lives in the session cookie. */
export class TokenService {
  constructor(secret, lifetimeDays) {
    this.secret = secret;
    this.lifetimeDays = lifetimeDays;
  }

  issue(user) {
    return jwt.sign({ sub: String(user._id) }, this.secret, { expiresIn: `${this.lifetimeDays}d` });
  }

  /** Returns the user id inside a valid token, or null for a missing, tampered or expired one. */
  verify(token) {
    try {
      return jwt.verify(token, this.secret).sub;
    } catch {
      return null;
    }
  }

  get maxAgeMs() {
    return this.lifetimeDays * 24 * 60 * 60 * 1000;
  }
}
