import { BaseApi } from './BaseApi.js';

export class ScreenshotApi extends BaseApi {
  constructor(http) {
    super(http, 'screenshots');
  }

  list() {
    return this.http.get(this.path());
  }

  add(lessonKey, seconds, dataUrl) {
    return this.http.post(this.path(), { lessonKey, seconds, dataUrl });
  }

  remove(id) {
    return this.http.delete(this.path(`/${id}`));
  }

  /** URL an <img> can point at (the session cookie authorises it). */
  imageUrl(id) {
    return `${this.http.baseUrl}${this.path(`/${id}/image`)}`;
  }
}
