import { BaseApi } from './BaseApi.js';

export class CodeApi extends BaseApi {
  constructor(http) {
    super(http, 'code');
  }

  starters() {
    return this.http.get(this.path('/starters'));
  }

  run(language, code, stdin) {
    return this.http.post(this.path('/run'), { language, code, stdin });
  }

  submit(slug, language, code) {
    return this.http.post(this.path('/submit'), { slug, language, code });
  }
}
