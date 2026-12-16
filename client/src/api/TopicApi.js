import { BaseApi } from './BaseApi.js';

export class TopicApi extends BaseApi {
  constructor(http) {
    super(http, 'topics');
  }

  list() {
    return this.http.get(this.path());
  }

  get(slug) {
    return this.http.get(this.path(`/${slug}`));
  }
}
