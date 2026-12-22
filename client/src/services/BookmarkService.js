import { api } from '../api/index.js';

/** The sections the student saved for later. Shared by the section page (the button) and the sidebar (the list). */
class BookmarkService {
  items = [];

  #listeners = new Set();

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #publish(items) {
    this.items = items;
    this.#listeners.forEach((listener) => listener());
  }

  async load() {
    try {
      this.#publish(await api.bookmarks.list());
    } catch {
      this.#publish([]);
    }
  }

  clear() {
    this.#publish([]);
  }

  has(trackId, sectionKey) {
    return this.items.some((item) => item.trackId === trackId && item.sectionKey === sectionKey);
  }

  /** Adds or removes the bookmark. `section` carries trackId, stepSlug, sectionKey, title, trackTitle and kind. */
  async toggle(section) {
    const next = !this.has(section.trackId, section.sectionKey);
    this.#publish(await api.bookmarks.set(section, next));
    return next;
  }

  /** Where a bookmark opens. */
  static link(item) {
    return `/topics/${item.trackId}/${item.stepSlug}/${encodeURIComponent(item.sectionKey)}`;
  }
}

export const bookmarkService = new BookmarkService();
export { BookmarkService };
