import { sessionService } from '../services/SessionService.js';

/** Remembers what the student typed for each problem and language, so a refresh loses nothing. */
export class CodeDraftStore {
  static key(slug, language) {
    return sessionService.storageKey(`infosys-prep.code.${slug}.${language}`);
  }

  static load(slug, language) {
    return localStorage.getItem(CodeDraftStore.key(slug, language));
  }

  static save(slug, language, code) {
    localStorage.setItem(CodeDraftStore.key(slug, language), code);
  }

  static clear(slug, language) {
    localStorage.removeItem(CodeDraftStore.key(slug, language));
  }

  static get preferredLanguage() {
    return localStorage.getItem('infosys-prep.language') || 'python';
  }

  static set preferredLanguage(language) {
    localStorage.setItem('infosys-prep.language', language);
  }
}
