import { BaseApi } from './BaseApi.js';

export class LessonApi extends BaseApi {
  constructor(http) {
    super(http, 'lessons');
  }

  list() {
    return this.http.get(this.path());
  }

  set(key, done) {
    return this.http.put(this.path(`/${key}`), { done });
  }
}
