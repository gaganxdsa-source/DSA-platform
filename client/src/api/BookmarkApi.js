import { BaseApi } from './BaseApi.js';

export class BookmarkApi extends BaseApi {
  constructor(http) {
    super(http, 'bookmarks');
  }

  list() {
    return this.http.get(this.path());
  }

  set(section, bookmarked) {
    return this.http.put(this.path(), { ...section, bookmarked });
  }
}
