import { BaseApi } from './BaseApi.js';

export class DashboardApi extends BaseApi {
  constructor(http) {
    super(http, 'dashboard');
  }

  get() {
    return this.http.get(this.path());
  }

  exam() {
    return this.http.get(this.path('/exam'));
  }
}
