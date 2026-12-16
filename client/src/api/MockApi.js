import { BaseApi } from './BaseApi.js';

export class MockApi extends BaseApi {
  constructor(http) {
    super(http, 'mocks');
  }

  start(durationMin) {
    return this.http.post(this.path('/start'), { durationMin });
  }

  finish(id, results) {
    return this.http.post(this.path(`/${id}/finish`), { results });
  }

  history() {
    return this.http.get(this.path());
  }
}
