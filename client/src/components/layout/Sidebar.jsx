import { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { bookmarkService } from '../../services/BookmarkService.js';
import { AppIcon } from '../common/AppIcon.jsx';
import { AppBrand } from '../../models/AppBrand.js';
import { ResumeStore } from '../../models/ResumeStore.js';
import { navigationService } from '../../services/NavigationService.js';

const SECTIONS_KEY = 'learning-hub:sidebar-sections';

const LEARN_LINKS = [{ to: '/', label: 'Dashboard', icon: 'home', end: true }];

const DSA_LINKS = [
  { to: '/path', label: 'Master Path', icon: 'path' },
  { to: '/dsa', label: 'DSA Topics', icon: 'topics', matches: ['/dsa', '/topics'], excludes: ['/topics/sysdesign', '/topics/fullstack', '/topics/linux', '/topics/sql', '/topics/aiwork', '/topics/aws', '/topics/onjob'] },
  { to: '/revision', label: 'Revision', icon: 'revision' },
  { to: '/course', label: 'Course', icon: 'course' },
];

const DESIGN_LINKS = [
  { to: '/topics/sysdesign', label: 'Lessons', icon: 'sysdesign', matches: ['/topics/sysdesign'] },
  { to: '/system-design/revision', label: 'Revision', icon: 'revision' },
  { to: '/system-design/course', label: 'Course', icon: 'course' },
];

const FULLSTACK_LINKS = [
  { to: '/topics/fullstack', label: 'Lessons', icon: 'fullstack', matches: ['/topics/fullstack'] },
  { to: '/full-stack/revision', label: 'Revision', icon: 'revision' },
  { to: '/full-stack/course', label: 'Course', icon: 'course' },
];

const LINUX_LINKS = [
  { to: '/topics/linux', label: 'Lessons', icon: 'linux', matches: ['/topics/linux'] },
  { to: '/linux/revision', label: 'Revision', icon: 'revision' },
  { to: '/linux/course', label: 'Course', icon: 'course' },
];

const SQL_LINKS = [
  { to: '/topics/sql', label: 'Lessons', icon: 'sql', matches: ['/topics/sql'] },
  { to: '/sql/revision', label: 'Revision', icon: 'revision' },
  { to: '/sql/course', label: 'Course', icon: 'course' },
];

const AI_WORK_LINKS = [
  { to: '/topics/aiwork', label: 'Lessons', icon: 'aiwork', matches: ['/topics/aiwork'] },
  { to: '/ai-work/revision', label: 'Revision', icon: 'revision' },
  { to: '/ai-work/course', label: 'Course', icon: 'course' },
];

const AWS_LINKS = [
  { to: '/topics/aws', label: 'Lessons', icon: 'aws', matches: ['/topics/aws'] },
  { to: '/aws/revision', label: 'Revision', icon: 'revision' },
  { to: '/aws/course', label: 'Course', icon: 'course' },
];

const ON_JOB_LINKS = [
  { to: '/topics/onjob', label: 'Lessons', icon: 'onjob', matches: ['/topics/onjob'] },
  { to: '/on-the-job/revision', label: 'Revision', icon: 'revision' },
  { to: '/on-the-job/course', label: 'Course', icon: 'course' },
];

const TOOL_LINKS = [
  { to: '/problems', label: 'Coding Practice', icon: 'practice' },
  { to: '/mock', label: 'Mock Test', icon: 'mock' },
  { to: '/notes', label: 'Revision Notes', icon: 'notes' },
  { to: '/quiz', label: 'MCQ Quiz', icon: 'quiz' },
  { to: '/flashcards', label: 'Flashcards', icon: 'flashcards' },
];

const ALL_LINKS = [...LEARN_LINKS, ...DSA_LINKS, ...DESIGN_LINKS, ...FULLSTACK_LINKS, ...LINUX_LINKS, ...SQL_LINKS, ...AI_WORK_LINKS, ...AWS_LINKS, ...ON_JOB_LINKS, ...TOOL_LINKS];

/** Left navigation. It can be hidden with the arrow button; the layout remembers the choice. */
export class Sidebar extends Component {
  state = { closed: Sidebar.readClosed() };

  /** Which sections the student folded away. Remembered between visits. */
  static readClosed() {
    try {
      return JSON.parse(window.localStorage.getItem(SECTIONS_KEY)) || {};
    } catch {
      return {};
    }
  }

  toggleSection = (id) => {
    this.setState(
      (state) => ({ closed: { ...state.closed, [id]: !state.closed[id] } }),
      () => {
        try {
          window.localStorage.setItem(SECTIONS_KEY, JSON.stringify(this.state.closed));
        } catch {
          // the choice just will not be remembered
        }
      },
    );
  };

  /** A heading that folds its list away. */
  renderSection(id, title, content, badge) {
    const open = !this.state.closed[id];
    return (
      <section key={id} className="sidebar-section">
        <button type="button" className={`sidebar-heading sidebar-heading-btn ${open ? 'is-open' : ''}`} onClick={() => this.toggleSection(id)} aria-expanded={open}>
          <span>{title}</span>
          {badge}
          <AppIcon name="down" className="sidebar-chevron" />
        </button>
        {open && content}
      </section>
    );
  }

  componentDidMount() {
    this.unsubscribe = bookmarkService.subscribe(() => this.forceUpdate());
    // Every page the student visits is remembered as the "last page" of the sidebar tab it belongs to.
    this.unsubscribeRoute = navigationService.subscribe(() => this.rememberPage());
    this.rememberPage();
  }

  componentWillUnmount() {
    this.unsubscribe?.();
    this.unsubscribeRoute?.();
  }

  /** Is this page inside the sidebar tab? (Same rule that highlights the tab.) */
  static inTab(link, path) {
    if (link.excludes?.some((prefix) => path.startsWith(prefix))) return false;
    if (link.end) return path === link.to;
    return (link.matches || [link.to]).some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
  }

  rememberPage() {
    const path = navigationService.pathname + navigationService.search.toString().replace(/^(?=.)/, '?');
    ALL_LINKS.filter((link) => Sidebar.inTab(link, navigationService.pathname)).forEach((link) => ResumeStore.setLastPath(link.to, path));
  }

  /** Coming back to a tab from another one opens the page you were on there. Clicking the tab you are already in goes to its top page. */
  openTab = (link) => (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (Sidebar.inTab(link, navigationService.pathname)) return;
    const last = ResumeStore.lastPath(link.to);
    if (last && last !== link.to) {
      event.preventDefault();
      navigationService.navigate(last);
    }
  };

  linkClass = (link) => ({ isActive }) => {
    const here = window.location.pathname;
    const excluded = link.excludes?.some((prefix) => here.startsWith(prefix));
    const alsoActive = link.matches?.some((prefix) => here.startsWith(prefix));
    return (isActive || alsoActive) && !excluded ? 'nav-link active' : 'nav-link';
  };

  renderLink = (link) => (
    <li key={link.to}>
      <NavLink to={link.to} end={link.end} className={this.linkClass(link)} onClick={this.openTab(link)}>
        <AppIcon name={link.icon} className="nav-icon" />
        <span>{link.label}</span>
      </NavLink>
    </li>
  );

  renderSaved() {
    const count = bookmarkService.items.length;
    return (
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
          {this.renderSection('learn', 'Learn', <ul>{LEARN_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('dsa', 'DSA course', <ul>{DSA_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('design', 'System Design', <ul>{DESIGN_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('fullstack', 'Full Stack', <ul>{FULLSTACK_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('linux', 'Linux', <ul>{LINUX_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('sql', 'DBMS & SQL', <ul>{SQL_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('aiwork', 'AI at Work', <ul>{AI_WORK_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('aws', 'AWS', <ul>{AWS_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('onjob', 'On the Job', <ul>{ON_JOB_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('tools', 'Tools', <ul>{TOOL_LINKS.map(this.renderLink)}</ul>)}
          {this.renderSection('saved', 'Saved', this.renderSaved(), bookmarkService.items.length > 0 && <span className="bm-count">{bookmarkService.items.length}</span>)}
        </div>
        {this.props.children}
      </nav>
    );
  }
}
