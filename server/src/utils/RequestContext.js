import { AsyncLocalStorage } from 'node:async_hooks';

/**
 * Remembers who is making the current request, so repositories can keep every
 * user's data separate without each service method having to pass a user id down.
 */
class RequestContextStore {
  #storage = new AsyncLocalStorage();

  /** Runs `callback` (and everything it awaits) on behalf of `user`. */
  run(user, callback) {
    return this.#storage.run({ user }, callback);
  }

  /** The signed-in user's id, or undefined outside a request (seed scripts). */
  get userId() {
    return this.#storage.getStore()?.user?.id;
  }

  /** True while handling a request that went through the login check. */
  get active() {
    return Boolean(this.#storage.getStore());
  }
}

export const requestContext = new RequestContextStore();
