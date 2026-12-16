import { Component } from 'react';
import { Outlet } from 'react-router-dom';
import { api } from '../../api/index.js';
import { Sidebar } from './Sidebar.jsx';
import { AppIcon } from '../common/AppIcon.jsx';
import { NotificationHost } from '../common/NotificationHost.jsx';
import { sessionService } from '../../services/SessionService.js';
import { navigationService } from '../../services/NavigationService.js';
import { notifications } from '../../services/NotificationService.js';
import { ExamCountdown } from './ExamCountdown.jsx';

const STORAGE_KEY = 'infosys-prep:sidebar-hidden';

/** App shell: slide-away sidebar with the live exam countdown, page content on the right. */
export class AppLayout extends Component {
  state = { exam: null, hidden: AppLayout.readPreference(), user: sessionService.user, checking: !sessionService.user };

  mounted = false;

  static readPreference() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  async componentDidMount() {
    this.mounted = true;
    this.unsubscribe = sessionService.subscribe(() => this.onSessionChange());
    // Everything in the app needs an account: check the cookie, else go to the sign-in page.
    if (!sessionService.user) {
      try {
        sessionService.set(await api.auth.me());
      } catch {
        this.goToLogin();
        return;
      }
    }
    if (!this.mounted) return;
    this.setState({ user: sessionService.user, checking: false });
    try {
      const exam = await api.dashboard.exam();
      if (this.mounted) this.setState({ exam });
    } catch {
      if (this.mounted) this.setState({ exam: null });
    }
  }

  componentWillUnmount() {
    this.mounted = false;
    this.unsubscribe?.();
  }

  onSessionChange() {
    if (!this.mounted) return;
    if (!sessionService.user) {
      notifications.error('Your session ended. Please sign in again.');
      this.goToLogin();
    } else {
      this.setState({ user: sessionService.user });
    }
  }

  goToLogin() {
    const here = navigationService.pathname + navigationService.search.toString().replace(/^(?=.)/, '?');
    const next = here && here !== '/' ? `?next=${encodeURIComponent(here)}` : '';
    navigationService.navigate(`/login${next}`);
  }

  logout = async () => {
    const ok = await notifications.confirm({ title: 'Sign out?', message: 'Your progress is saved to your account.', confirmLabel: 'Sign out' });
    if (!ok) return;
    try {
      await api.auth.logout();
    } catch {
      /* the cookie may already be gone; signing out locally is still right */
    }
    this.unsubscribe?.();
    sessionService.clear();
    navigationService.navigate('/login');
    notifications.success('You have signed out.');
  };

  toggleSidebar = () => {
    const hidden = !this.state.hidden;
    this.setState({ hidden });
    try {
      window.localStorage.setItem(STORAGE_KEY, hidden ? '1' : '0');
    } catch {
      // the preference just will not be remembered
    }
  };

  render() {
    const { exam, hidden, user, checking } = this.state;
    if (checking) return <div className="auth-page"><p className="muted">Loading...</p></div>;
    return (
      <div className={`shell ${hidden ? 'shell-collapsed' : ''}`}>
        <Sidebar hidden={hidden} onToggle={this.toggleSidebar}>
          <div className="sidebar-footer">
            {user && (
              <div className="account">
                <AppIcon name="user" />
                <span className="account-name" title={user.email}>{user.name}</span>
                <button type="button" className="btn btn-small" onClick={this.logout} title="Sign out">
                  <AppIcon name="logout" /> Log out
                </button>
              </div>
            )}
            {exam && (
              <>
                <small>Infosys assessment in</small>
                <ExamCountdown examDate={exam.examDate} variant="compact" />
              </>
            )}
          </div>
        </Sidebar>
        {hidden && (
          <button type="button" className="sidebar-open" onClick={this.toggleSidebar} aria-label="Show the sidebar" title="Show the sidebar">
            <AppIcon name="menu" /> Menu
          </button>
        )}
        <main className="main">
          <Outlet />
        </main>
        <NotificationHost />
      </div>
    );
  }
}
