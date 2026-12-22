import { Component } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { bookmarkService, BookmarkService } from '../services/BookmarkService.js';

/** Every saved section, grouped by the course (track) it belongs to. */
export class BookmarksPage extends Component {
  componentDidMount() {
    this.unsubscribe = bookmarkService.subscribe(() => this.forceUpdate());
  }

  componentWillUnmount() {
    this.unsubscribe?.();
  }

  groups() {
    const byCourse = new Map();
    bookmarkService.items.forEach((item) => {
      if (!byCourse.has(item.trackId)) byCourse.set(item.trackId, { id: item.trackId, title: item.trackTitle, items: [] });
      byCourse.get(item.trackId).items.push(item);
    });
    return [...byCourse.values()];
  }

  remove = (item) => bookmarkService.toggle(item);

  render() {
    const groups = this.groups();
    return (
      <>
        <PageHeader title="Bookmarks" subtitle="Sections you saved, grouped by course." />
        {groups.length === 0 && <p className="muted no-match">Nothing saved yet. Use the star button on any section to bookmark it.</p>}
        {groups.map((group) => (
          <section key={group.id} className="section">
            <h2 className="section-title">{group.title} <span className="bm-count bm-count-dark">{group.items.length}</span></h2>
            <ul className="bm-page-list">
              {group.items.map((item) => (
                <li key={item.sectionKey} className="bm-page-row">
                  <Link to={BookmarkService.link(item)} className="bm-page-link">
                    <AppIcon name="bookmarked" className="bm-star" />
                    <span>{item.title}</span>
                  </Link>
                  <button type="button" className="btn btn-small" onClick={() => this.remove(item)}>Remove</button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </>
    );
  }
}
