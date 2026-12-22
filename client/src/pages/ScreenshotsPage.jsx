import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { Formatter } from '../models/Formatter.js';
import { notifications } from '../services/NotificationService.js';

/** Frames saved from lecture videos, grouped by the course they came from. */
export class ScreenshotsPage extends BasePage {
  state = { ...this.state, items: [], viewing: null };

  async load() {
    this.setState({ items: await api.screenshots.list() });
  }

  groups() {
    const byCourse = new Map();
    this.state.items.forEach((item) => {
      if (!byCourse.has(item.course)) byCourse.set(item.course, []);
      byCourse.get(item.course).push(item);
    });
    return [...byCourse.entries()];
  }

  remove = async (item) => {
    const yes = await notifications.confirm({ title: 'Delete this screenshot?', message: `From "${item.lessonTitle}". This cannot be undone.`, confirmLabel: 'Delete', tone: 'danger' });
    if (!yes) return;
    try {
      await api.screenshots.remove(item.id);
      this.setState((state) => ({ items: state.items.filter((entry) => entry.id !== item.id), viewing: null }));
    } catch (error) {
      notifications.error(error.message);
    }
  };

  renderViewer() {
    const { viewing } = this.state;
    if (!viewing) return null;
    return (
      <div className="rv-overlay" onClick={() => this.setState({ viewing: null })} role="dialog" aria-modal="true">
        <div className="rv-modal" onClick={(event) => event.stopPropagation()}>
          <div className="rv-modal-head">
            <strong>{viewing.lessonTitle} at {Formatter.clock(viewing.seconds)}</strong>
            <span>
              <button type="button" className="btn btn-small" onClick={() => this.remove(viewing)}><AppIcon name="delete" /> Delete</button>{' '}
              <button type="button" className="btn btn-small" onClick={() => this.setState({ viewing: null })}>Close</button>
            </span>
          </div>
          <img className="shot-full" src={api.screenshots.imageUrl(viewing.id)} alt={`${viewing.lessonTitle} at ${Formatter.clock(viewing.seconds)}`} />
        </div>
      </div>
    );
  }

  renderContent() {
    const groups = this.groups();
    return (
      <>
        <PageHeader title="Screenshots" subtitle="Frames you saved from lecture videos, grouped by course. Use the Screenshot button under any video." />
        {groups.length === 0 && <p className="muted no-match">No screenshots yet. Open a lecture and press Screenshot when you see something worth keeping.</p>}
        {groups.map(([course, items]) => (
          <section key={course} className="section">
            <h2 className="section-title">{course} <span className="bm-count bm-count-dark">{items.length}</span></h2>
            <div className="shot-grid">
              {items.map((item) => (
                <button key={item.id} type="button" className="shot-card" onClick={() => this.setState({ viewing: item })}>
                  <img src={api.screenshots.imageUrl(item.id)} alt={item.lessonTitle} loading="lazy" />
                  <span className="shot-meta"><strong>{item.lessonTitle}</strong><small>{Formatter.clock(item.seconds)}</small></span>
                </button>
              ))}
            </div>
          </section>
        ))}
        {this.renderViewer()}
      </>
    );
  }
}
