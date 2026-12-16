import { Component } from 'react';
import { navigationService } from '../../services/NavigationService.js';
import { Loader } from '../common/Loader.jsx';
import { notifications } from '../../services/NotificationService.js';
import { ErrorBanner } from '../common/ErrorBanner.jsx';

/**
 * Template-method base class for every page.
 * Subclasses implement load() (fetch data) and renderContent() (draw it).
 * Set `routePattern` on pages whose URL contains params, so they reload when it changes.
 */
export class BasePage extends Component {
  routePattern = null;

  state = { loading: true, error: null, notice: null };

  mounted = false;

  componentDidMount() {
    this.mounted = true;
    this.routeKey = this.currentRouteKey();
    this.unsubscribe = navigationService.subscribe(() => this.handleRouteChange());
    this.reload();
  }

  componentWillUnmount() {
    this.mounted = false;
    this.unsubscribe?.();
    this.onUnmount();
  }

  onUnmount() {}

  currentRouteKey() {
    return navigationService.pathname + navigationService.search.toString();
  }

  handleRouteChange() {
    if (!this.mounted || !this.routePattern || !navigationService.matches(this.routePattern)) return;
    const key = this.currentRouteKey();
    if (key !== this.routeKey) {
      this.routeKey = key;
      this.reload();
    }
  }

  async load() {}

  async reload() {
    this.setState({ loading: true, error: null });
    try {
      await this.load();
    } catch (error) {
      if (this.mounted) this.setState({ error: error.message });
    } finally {
      if (this.mounted) this.setState({ loading: false });
    }
  }

  /** Runs a user action; failures show a banner instead of breaking the page. */
  async perform(action) {
    try {
      this.setState({ notice: null });
      return await action();
    } catch (error) {
      notifications.error(error.message);
      return undefined;
    }
  }

  renderNotice() {
    // Failed actions now appear as toasts (see perform), so there is no inline banner.
    return null;
  }

  renderContent() {
    throw new Error(`${this.constructor.name} must implement renderContent()`);
  }

  render() {
    const { loading, error } = this.state;
    if (error) return <ErrorBanner message={error} onRetry={() => this.reload()} />;
    if (loading) return <Loader />;
    return this.renderContent();
  }
}
