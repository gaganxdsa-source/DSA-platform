import { BaseApi } from './BaseApi.js';

export class PlanApi extends BaseApi {
  constructor(http) {
    super(http, 'plan');
  }

  get() {
    return this.http.get(this.path());
  }

  setTask(key, done) {
    return this.http.put(this.path(`/tasks/${key}`), { done });
  }
}
