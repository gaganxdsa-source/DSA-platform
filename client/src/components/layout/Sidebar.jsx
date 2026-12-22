import { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { bookmarkService } from '../../services/BookmarkService.js';
import { AppIcon } from '../common/AppIcon.jsx';
import { AppBrand } from '../../models/AppBrand.js';

const LEARN_LINKS = [
  { to: '/', label: 'Dashboard', icon: 'home', end: true },
  { to: '/path', label: 'Master Path', icon: 'path' },
  { to: '/dsa', label: 'DSA Topics', icon: 'topics', matches: ['/dsa', '/topics'] },
  { to: '/revision', label: 'Revision', icon: 'revision' },
];

const TOOL_LINKS = [
  { to: '/problems', label: 'Coding Practice', icon: 'practice' },
  { to: '/mock', label: 'Mock Test', icon: 'mock' },
  { to: '/notes', label: 'Revision Notes', icon: 'notes' },
  { to: '/quiz', label: 'MCQ Quiz', icon: 'quiz' },
  { to: '/flashcards', label: 'Flashcards', icon: 'flashcards' },
  { to: '/course', label: 'My Course', icon: 'course' },
];

/** Left navigation. It can be hidden with the arrow button; the layout remembers the choice. */
export class Sidebar extends Component {
  componentDidMount() {
    this.unsubscribe = bookmarkService.subscribe(() => this.forceUpdate());
  }

  componentWillUnmount() {
    this.unsubscribe?.();
  }

  linkClass = (link) => ({ isActive }) => {
    const alsoActive = link.matches?.some((prefix) => window.location.pathname.startsWith(prefix));
    return isActive || alsoActive ? 'nav-link active' : 'nav-link';
  };

  renderLink = (link) => (
    <li key={link.to}>
      <NavLink to={link.to} end={link.end} className={this.linkClass(link)}>
        <AppIcon name={link.icon} className="nav-icon" />
        <span>{link.label}</span>
      </NavLink>
    </li>
  );

  renderBookmarks() {
    const count = bookmarkService.items.length;
    return (
      <>
        <p className="sidebar-heading">Saved</p>
        <ul>
          <li>
            <NavLink to="/bookmarks" className="nav-link">
              <AppIcon name="bookmarked" className="nav-icon bm-star" />
              <span>Bookmarks</span>
              {count > 0 && <span className="bm-count">{count}</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/screenshots" className="nav-link">
              <AppIcon name="camera" className="nav-icon" />
              <span>Screenshots</span>
            </NavLink>
          </li>
        </ul>
      </>
    );
  }

  render() {
    return (
      <nav className="sidebar" aria-label="Main" aria-hidden={this.props.hidden}>
        <div className="brand">
          <span className="brand-mark">{AppBrand.initials}</span>
          <div>
            <strong>{AppBrand.name}</strong>
            <small>{AppBrand.tagline}</small>
          </div>
          <button type="button" className="sidebar-toggle" onClick={this.props.onToggle} aria-label="Hide the sidebar" title="Hide the sidebar">
            <AppIcon name="back" />
          </button>
        </div>
        <div className="sidebar-scroll">
          <p className="sidebar-heading">Learn</p>
          <ul>{LEARN_LINKS.map(this.renderLink)}</ul>
          <p className="sidebar-heading">Tools</p>
          <ul>{TOOL_LINKS.map(this.renderLink)}</ul>
          {this.renderBookmarks()}
        </div>
        {this.props.children}
      </nav>
    );
  }
}
