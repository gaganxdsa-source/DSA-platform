import { BaseApi } from './BaseApi.js';

export class QuizApi extends BaseApi {
  constructor(http) {
    super(http, 'quizzes');
  }

  start(config) {
    return this.http.post(this.path('/start'), config);
  }

  check(questionId, selectedIndex) {
    return this.http.post(this.path('/check'), { questionId, selectedIndex });
  }

  submit(payload) {
    return this.http.post(this.path('/submit'), payload);
  }

  history() {
    return this.http.get(this.path('/history'));
  }
}
