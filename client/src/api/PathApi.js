import { BaseApi } from './BaseApi.js';

export class PathApi extends BaseApi {
  constructor(http) {
    super(http, 'path');
  }

  /** group: 'master' (Recursion, Backtracking, DP) or 'topics' (the other DSA topics). */
  overview(group = 'master') {
    return this.http.get(this.path(group === 'topics' ? '?group=topics' : ''));
  }

  /** Every DSA topic as a road trip: Recursion, Backtracking and DP first, then the rest. Master tracks are shown as road topics here. */
  async roadTracks() {
    const [core, rest] = await Promise.all([this.overview('master'), this.overview('topics')]);
    return [...core.map((track) => ({ ...track, group: 'topics' })), ...rest];
  }

  step(slug) {
    return this.http.get(this.path(`/steps/${slug}`));
  }

  setStepDone(slug, done) {
    return this.http.put(this.path(`/steps/${slug}`), { done });
  }
}
