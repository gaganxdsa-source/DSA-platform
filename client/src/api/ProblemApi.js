import { BaseApi } from './BaseApi.js';

export class ProblemApi extends BaseApi {
  constructor(http) {
    super(http, 'problems');
  }

  list(filters = {}) {
    return this.http.get(this.path(), filters);
  }

  get(slug) {
    return this.http.get(this.path(`/${slug}`));
  }

  saveProgress(slug, changes) {
    return this.http.put(this.path(`/${slug}/progress`), changes);
  }
}
