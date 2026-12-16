import { BaseApi } from './BaseApi.js';

export class AuthApi extends BaseApi {
  constructor(http) {
    super(http, 'auth');
  }

  register(name, email, password) {
    return this.http.post(this.path('/register'), { name, email, password });
  }

  login(email, password) {
    return this.http.post(this.path('/login'), { email, password });
  }

  logout() {
    return this.http.post(this.path('/logout'));
  }

  me() {
    return this.http.get(this.path('/me'));
  }
}
