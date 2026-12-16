import { BaseApi } from './BaseApi.js';

export class FlashcardApi extends BaseApi {
  constructor(http) {
    super(http, 'flashcards');
  }

  due(topics = [], limit = 40) {
    return this.http.get(this.path(), { due: 'true', topics: topics.join(','), limit });
  }

  all(topics = []) {
    return this.http.get(this.path(), { topics: topics.join(',') });
  }

  review(id, rating) {
    return this.http.post(this.path(`/${id}/review`), { rating });
  }

  stats() {
    return this.http.get(this.path('/stats'));
  }
}
