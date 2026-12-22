import { ValidationError } from '../errors/ValidationError.js';

const MAX_BOOKMARKS = 300;

/** The sections a student has saved for later. */
export class BookmarkService {
  constructor(bookmarkRepository) {
    this.bookmarkRepository = bookmarkRepository;
  }

  async list() {
    const bookmarks = await this.bookmarkRepository.findNewestFirst();
    return bookmarks.map(({ trackId, stepSlug, sectionKey, title, trackTitle, kind }) => ({ trackId, stepSlug, sectionKey, title, trackTitle, kind }));
  }

  async set({ trackId, stepSlug, sectionKey, title, trackTitle, kind, bookmarked }) {
    for (const [name, value] of Object.entries({ trackId, sectionKey })) {
      if (typeof value !== 'string' || !value || value.length > 120) throw new ValidationError(`${name} is not valid`);
    }
    if (!bookmarked) {
      await this.bookmarkRepository.remove(trackId, sectionKey);
      return this.list();
    }
    for (const [name, value] of Object.entries({ stepSlug, title })) {
      if (typeof value !== 'string' || !value || value.length > 200) throw new ValidationError(`${name} is not valid`);
    }
    if ((await this.bookmarkRepository.count()) >= MAX_BOOKMARKS) throw new ValidationError('You have saved the most bookmarks allowed. Remove some first.');
    await this.bookmarkRepository.save({
      trackId,
      stepSlug,
      sectionKey,
      title,
      trackTitle: String(trackTitle || '').slice(0, 120),
      kind: String(kind || 'video').slice(0, 20),
    });
    return this.list();
  }
}
