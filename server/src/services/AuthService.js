import { ForbiddenError } from '../errors/ForbiddenError.js';
import { ConflictError } from '../errors/ConflictError.js';
import { UnauthorizedError } from '../errors/UnauthorizedError.js';
import { ValidationError } from '../errors/ValidationError.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Sign up, sign in and look up the current account. */
export class AuthService {
  constructor({ userRepository, hasher, tokens, legacyOwners, allowSignup = true }) {
    this.allowSignup = allowSignup;
    this.userRepository = userRepository;
    this.hasher = hasher;
    this.tokens = tokens;
    this.legacyOwners = legacyOwners;
  }

  #publicUser(user) {
    return { id: String(user._id), name: user.name, email: user.email };
  }

  #cleanEmail(email) {
    const value = String(email || '').trim().toLowerCase();
    if (!EMAIL_PATTERN.test(value) || value.length > 254) throw new ValidationError('Enter a valid email address');
    return value;
  }

  async register({ name, email, password }) {
    if (!this.allowSignup) throw new ForbiddenError('New accounts are switched off on this server');
    const cleanName = String(name || '').trim();
    if (cleanName.length < 2 || cleanName.length > 60) throw new ValidationError('Name must be 2 to 60 characters');
    const cleanEmail = this.#cleanEmail(email);
    if (typeof password !== 'string' || password.length < 8) throw new ValidationError('Password must be at least 8 characters');
    if (password.length > 200) throw new ValidationError('Password is too long');
    if (await this.userRepository.findByEmail(cleanEmail)) throw new ConflictError('An account with this email already exists');

    const isFirstUser = (await this.userRepository.count()) === 0;
    const { salt, hash } = await this.hasher.hash(password);
    let user;
    try {
      user = await this.userRepository.create({ name: cleanName, email: cleanEmail, passwordHash: hash, passwordSalt: salt });
    } catch (error) {
      if (error?.code === 11000) throw new ConflictError('An account with this email already exists');
      throw error;
    }
    if (isFirstUser) await this.legacyOwners.claimFor(String(user._id));
    return { user: this.#publicUser(user), token: this.tokens.issue(user) };
  }

  async login({ email, password }) {
    const user = await this.userRepository.findByEmail(this.#cleanEmail(email));
    // The same message for "no such account" and "wrong password", so emails cannot be probed.
    const fail = () => new UnauthorizedError('Wrong email or password');
    if (!user || typeof password !== 'string') throw fail();
    if (!(await this.hasher.verify(password, user.passwordSalt, user.passwordHash))) throw fail();
    await this.userRepository.touchLogin(user._id);
    return { user: this.#publicUser(user), token: this.tokens.issue(user) };
  }

  async me(userId) {
    const user = userId ? await this.userRepository.findById(userId) : null;
    if (!user) throw new UnauthorizedError();
    return this.#publicUser(user);
  }
}
