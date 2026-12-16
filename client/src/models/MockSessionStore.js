import { sessionService } from '../services/SessionService.js';

/** Remembers a running mock exam so a page refresh does not lose it. */
export class MockSessionStore {
  static KEY = 'infosys-prep.active-mock';

  static save(session) {
    localStorage.setItem(sessionService.storageKey(MockSessionStore.KEY), JSON.stringify(session));
  }

  static load() {
    try {
      return JSON.parse(localStorage.getItem(sessionService.storageKey(MockSessionStore.KEY)));
    } catch {
      return null;
    }
  }

  static clear() {
    localStorage.removeItem(sessionService.storageKey(MockSessionStore.KEY));
  }
}
