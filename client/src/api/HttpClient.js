import { sessionService } from '../services/SessionService.js';

/** Error thrown for any failed API call; `message` is safe to show to the student. */
export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Thin wrapper over fetch that unwraps the { success, data } envelope used by the server. */
export class HttpClient {
  constructor(baseUrl = '/api') {
    this.baseUrl = baseUrl;
  }

  async request(method, path, body) {
    let response;
    try {
      response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
      });
    } catch {
      throw new ApiError('Cannot reach the API. Is the server running on port 5050?', 0);
    }

    let payload = null;
    try {
      payload = await response.json();
    } catch {
      payload = null;
    }

    // The session ended (cookie expired or removed): go back to the sign-in page. Sign-in itself is excluded.
    if (response.status === 401 && !path.startsWith('/auth/') && sessionService.user) {
      sessionService.clear();
    }

    if (!response.ok || !payload?.success) {
      throw new ApiError(payload?.message || `Request failed (${response.status})`, response.status);
    }
    return payload.data;
  }

  get(path, params) {
    return this.request('GET', `${path}${this.#query(params)}`);
  }

  post(path, body = {}) {
    return this.request('POST', path, body);
  }

  put(path, body = {}) {
    return this.request('PUT', path, body);
  }

  delete(path) {
    return this.request('DELETE', path);
  }

  #query(params) {
    if (!params) return '';
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') search.set(key, value);
    });
    const text = search.toString();
    return text ? `?${text}` : '';
  }
}
