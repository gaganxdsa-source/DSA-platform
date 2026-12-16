import { Component } from 'react';
import { NavLink } from 'react-router-dom';
import { AppIcon } from '../common/AppIcon.jsx';

const LEARN_LINKS = [
  { to: '/', label: 'Dashboard', icon: 'home', end: true },
  { to: '/path', label: 'Master Path', icon: 'path' },
  { to: '/dsa', label: 'DSA Topics', icon: 'topics', matches: ['/dsa', '/topics'] },
  { to: '/revision', label: 'Revision', icon: 'revision' },
];

const TOOL_LINKS = [
  { to: '/plan', label: '5-Day Plan', icon: 'plan' },
  { to: '/problems', label: 'Coding Practice', icon: 'practice' },
  { to: '/mock', label: 'Mock Test', icon: 'mock' },
  { to: '/notes', label: 'Revision Notes', icon: 'notes' },
  { to: '/quiz', label: 'MCQ Quiz', icon: 'quiz' },
  { to: '/flashcards', label: 'Flashcards', icon: 'flashcards' },
  { to: '/course', label: 'My Course', icon: 'course' },
];

/** Left navigation. It can be hidden with the arrow button; the layout remembers the choice. */
export class Sidebar extends Component {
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

  render() {
    return (
      <nav className="sidebar" aria-label="Main" aria-hidden={this.props.hidden}>
        <div className="brand">
          <span className="brand-mark">IP</span>
          <div>
            <strong>Infosys Prep Hub</strong>
            <small>SP / DSE sprint</small>
          </div>
          <button type="button" className="sidebar-toggle" onClick={this.props.onToggle} aria-label="Hide the sidebar" title="Hide the sidebar">
            <AppIcon name="back" />
          </button>
        </div>
        <div className="sidebar-scroll">
          <p className="sidebar-heading">Learn</p>
          <ul>{LEARN_LINKS.map(this.renderLink)}</ul>
          <p className="sidebar-heading">Exam tools</p>
          <ul>{TOOL_LINKS.map(this.renderLink)}</ul>
        </div>
        {this.props.children}
      </nav>
    );
  }
}
