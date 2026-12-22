import { AppBrand } from '../models/AppBrand.js';
import { Component } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { sessionService } from '../services/SessionService.js';
import { navigationService } from '../services/NavigationService.js';

/** Sign in or create an account. `mode` is "login" or "register". */
export class AuthPage extends Component {
  state = { name: '', email: '', password: '', error: null, busy: false, checking: true, showPassword: false };

  mounted = false;

  async componentDidMount() {
    this.mounted = true;
    // Already signed in (cookie still valid)? Skip straight to the app.
    try {
      sessionService.set(await api.auth.me());
      navigationService.navigate(this.nextPath());
    } catch {
      if (this.mounted) this.setState({ checking: false });
    }
  }

  componentWillUnmount() {
    this.mounted = false;
  }

  /** Where to go after signing in: the page the user was trying to open, if it is inside this app. */
  nextPath() {
    const next = navigationService.search.get('next');
    return next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/login') && !next.startsWith('/register') ? next : '/';
  }

  change = (field) => (event) => this.setState({ [field]: event.target.value, error: null });

  submit = async (event) => {
    event.preventDefault();
    const { name, email, password } = this.state;
    const registering = this.props.mode === 'register';
    this.setState({ busy: true, error: null });
    try {
      const user = registering ? await api.auth.register(name, email, password) : await api.auth.login(email, password);
      sessionService.set(user);
      navigationService.navigate(this.nextPath());
    } catch (error) {
      if (this.mounted) this.setState({ error: error.message, busy: false });
    }
  };

  render() {
    if (this.state.checking) return <div className="auth-page"><p className="muted">Loading...</p></div>;
    const registering = this.props.mode === 'register';
    const { name, email, password, error, busy, showPassword } = this.state;
    const next = navigationService.search.get('next');
    const suffix = next ? `?next=${encodeURIComponent(next)}` : '';

    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">
            <span className="brand-mark">{AppBrand.initials}</span>
            <div>
              <strong>{AppBrand.name}</strong>
              <small>{AppBrand.tagline}</small>
            </div>
          </div>
          <h1>{registering ? 'Create your account' : 'Welcome back'}</h1>
          <p className="muted">{registering ? 'Your progress, notes and scores are saved to your account.' : 'Sign in to carry on where you stopped.'}</p>

          <form onSubmit={this.submit} noValidate>
            {registering && (
              <label>
                Your name
                <input type="text" autoComplete="name" value={name} onChange={this.change('name')} placeholder="Gagan" maxLength={60} required />
              </label>
            )}
            <label>
              Email
              <input type="email" autoComplete="email" value={email} onChange={this.change('email')} placeholder="you@example.com" required />
            </label>
            <label>
              Password
              <span className="auth-password">
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={registering ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={this.change('password')}
                  placeholder={registering ? 'At least 8 characters' : 'Your password'}
                  required
                />
                <button type="button" className="auth-eye" onClick={() => this.setState({ showPassword: !showPassword })} aria-label={showPassword ? 'Hide the password' : 'Show the password'}>
                  <AppIcon name={showPassword ? 'hide' : 'show'} />
                </button>
              </span>
            </label>
            {error && <div className="banner banner-error" role="alert">{error}</div>}
            <button type="submit" className="btn btn-primary auth-submit" disabled={busy}>
              {busy ? 'Please wait...' : registering ? 'Create account' : 'Sign in'}
            </button>
          </form>

          <p className="auth-switch">
            {registering ? (
              <>Already have an account? <Link to={`/login${suffix}`}>Sign in</Link></>
            ) : (
              <>New here? <Link to={`/register${suffix}`}>Create an account</Link></>
            )}
          </p>
        </div>
      </div>
    );
  }
}
