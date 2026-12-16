/** Simple start / stop / reset stopwatch for practice timing. */
export class Stopwatch {
  constructor() {
    this.reset();
  }

  reset() {
    this.accumulatedMs = 0;
    this.startedAt = null;
  }

  get running() {
    return this.startedAt !== null;
  }

  start() {
    if (!this.running) this.startedAt = Date.now();
  }

  stop() {
    if (this.running) {
      this.accumulatedMs += Date.now() - this.startedAt;
      this.startedAt = null;
    }
  }

  get elapsedMs() {
    return this.accumulatedMs + (this.running ? Date.now() - this.startedAt : 0);
  }

  get elapsedSeconds() {
    return Math.floor(this.elapsedMs / 1000);
  }
}
