import { sessionService } from '../services/SessionService.js';

const MAX_VIDEOS = 200;

/**
 * Remembers where the student was, so leaving a tab and coming back (or refreshing) picks up exactly there:
 * the last page of each sidebar tab, which video was open, how far it had played and whether it was playing.
 * Everything lives in this browser's localStorage, one bucket per signed-in user.
 */
export class ResumeStore {
  static #read(name) {
    try {
      return JSON.parse(localStorage.getItem(sessionService.storageKey(`learning-hub:resume:${name}`))) || {};
    } catch {
      return {};
    }
  }

  static #write(name, value) {
    try {
      localStorage.setItem(sessionService.storageKey(`learning-hub:resume:${name}`), JSON.stringify(value));
    } catch {
      // storage full or blocked: resuming just will not work
    }
  }

  // --- Video position ---------------------------------------------------------------

  /** { t: seconds, playing: boolean } or null. */
  static video(lessonKey) {
    return ResumeStore.#read('videos')[lessonKey] || null;
  }

  static saveVideo(lessonKey, seconds, playing) {
    const all = ResumeStore.#read('videos');
    all[lessonKey] = { t: Math.round(seconds * 10) / 10, playing: Boolean(playing), at: Date.now() };
    const keys = Object.keys(all);
    if (keys.length > MAX_VIDEOS) {
      keys.sort((a, b) => all[a].at - all[b].at).slice(0, keys.length - MAX_VIDEOS).forEach((key) => delete all[key]);
    }
    ResumeStore.#write('videos', all);
  }

  /** How much of a lecture has been watched so far (0 to 1, the furthest point reached). Kept after the lecture ends. */
  static progress(lessonKey) {
    return ResumeStore.#read('progress')[lessonKey] || 0;
  }

  static saveProgress(lessonKey, fraction) {
    const value = Math.min(1, Math.max(0, Math.round(fraction * 1000) / 1000));
    const all = ResumeStore.#read('progress');
    if (!(value > (all[lessonKey] || 0))) return;
    all[lessonKey] = value;
    ResumeStore.#write('progress', all);
  }

  static clearVideo(lessonKey) {
    const all = ResumeStore.#read('videos');
    delete all[lessonKey];
    ResumeStore.#write('videos', all);
  }

  // --- Which player is open in a list of lectures -------------------------------------

  static setOpen(lessonKey, open) {
    const all = ResumeStore.#read('open');
    if (open) all[lessonKey] = true;
    else delete all[lessonKey];
    ResumeStore.#write('open', all);
  }

  /** The first of these lessons that was left open, or null. */
  static openAmong(lessonKeys) {
    const all = ResumeStore.#read('open');
    return lessonKeys.find((key) => all[key]) || null;
  }

  // --- The video open on a Revision page -----------------------------------------------

  static revision(scope) {
    return ResumeStore.#read('revision')[scope] || null;
  }

  static setRevision(scope, sectionKey) {
    const all = ResumeStore.#read('revision');
    if (sectionKey) all[scope] = sectionKey;
    else delete all[scope];
    ResumeStore.#write('revision', all);
  }

  // --- The last page of each sidebar tab --------------------------------------------------

  static lastPath(tab) {
    return ResumeStore.#read('paths')[tab] || null;
  }

  static setLastPath(tab, path) {
    const all = ResumeStore.#read('paths');
    if (all[tab] === path) return;
    all[tab] = path;
    ResumeStore.#write('paths', all);
  }
}
