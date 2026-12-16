/** Splits a long lecture into short watch-able parts (no re-encoding, just start and end times). */
export class VideoParts {
  constructor(durationSec, { partSec = 480, minSplitSec = 600 } = {}) {
    this.durationSec = durationSec;
    this.parts = [];
    if (!durationSec || durationSec <= minSplitSec) {
      this.parts.push({ start: 0, end: durationSec || 0 });
      return;
    }
    const count = Math.ceil(durationSec / partSec);
    const size = durationSec / count;
    for (let index = 0; index < count; index += 1) {
      this.parts.push({ start: Math.floor(index * size), end: index === count - 1 ? durationSec : Math.floor((index + 1) * size) });
    }
  }

  get isSplit() {
    return this.parts.length > 1;
  }

  partAt(time) {
    const index = this.parts.findIndex((part) => time < part.end);
    return index === -1 ? this.parts.length - 1 : index;
  }
}
