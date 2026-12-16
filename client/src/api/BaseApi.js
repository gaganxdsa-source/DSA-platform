/** Every feature API gets the shared HttpClient and a resource prefix. */
export class BaseApi {
  constructor(http, resource) {
    this.http = http;
    this.resource = resource;
  }

  path(suffix = '') {
    return `/${this.resource}${suffix}`;
  }
}
