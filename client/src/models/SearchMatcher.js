/** Decides whether a piece of text matches what the user typed: every word typed must appear, in any order. */
export class SearchMatcher {
  constructor(query) {
    this.words = (query || '').toLowerCase().split(/\s+/).filter(Boolean);
  }

  get active() {
    return this.words.length > 0;
  }

  /** True when no search is typed, or when all the words are found in the given texts together. */
  matches(...texts) {
    if (!this.active) return true;
    const haystack = texts.filter(Boolean).join(' ').toLowerCase();
    return this.words.every((word) => haystack.includes(word));
  }
}
