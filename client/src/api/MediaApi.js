import { BaseApi } from './BaseApi.js';

export class MediaApi extends BaseApi {
  constructor(http) {
    super(http, 'media');
  }

  /** Asks the server to get the file ready (extracts from a zip the first time). */
  prepare(lessonKey) {
    return this.http.get(this.path(`/${lessonKey}/prepare`));
  }

  /** URL the <video> or <a> element can point at. */
  url(lessonKey) {
    return `${this.http.baseUrl}${this.path(`/${lessonKey}`)}`;
  }
}
