/**
 * Who is signed in on this browser. The server keeps the real session (an httpOnly cookie);
 * this only remembers the account's name and id for the screen and for naming saved drafts.
 */
class SessionService {
  user = null;

  #listeners = new Set();

  set(user) {
    this.user = user;
    this.#listeners.forEach((listener) => listener());
  }

  clear() {
    this.set(null);
  }

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  /** A localStorage key that belongs to the signed-in user, so accounts on one browser never mix. */
  storageKey(key) {
    return this.user ? `${key}@${this.user.id}` : key;
  }
}

export const sessionService = new SessionService();
