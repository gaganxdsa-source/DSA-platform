import { matchPath } from 'react-router-dom';

/**
 * Gives class components router powers (navigate, read params and query)
 * without hooks. The router instance is attached once in router.jsx.
 */
class NavigationService {
  attach(router) {
    this.router = router;
  }

  navigate(path) {
    return this.router.navigate(path);
  }

  get pathname() {
    return this.router.state.location.pathname;
  }

  get search() {
    return new URLSearchParams(this.router.state.location.search);
  }

  matches(pattern) {
    return Boolean(matchPath(pattern, this.pathname));
  }

  params(pattern) {
    return matchPath(pattern, this.pathname)?.params ?? {};
  }

  /** Comma-separated query value as an array, e.g. ?topics=dp,graphs. */
  listParam(name) {
    const value = this.search.get(name);
    return value ? value.split(',').filter(Boolean) : [];
  }

  subscribe(listener) {
    return this.router.subscribe(listener);
  }
}

export const navigationService = new NavigationService();
