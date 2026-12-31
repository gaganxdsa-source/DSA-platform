import { Component } from 'react';
import { api } from '../../api/index.js';
import { Badge } from '../common/Badge.jsx';
import { LessonPlayer } from '../video/LessonPlayer.jsx';
import { WatchedLine } from '../video/WatchedLine.jsx';
import { ResumeStore } from '../../models/ResumeStore.js';

/** The lectures that go with a step. One player open at a time. */
export class WatchList extends Component {
  /** A player that was left open (another sidebar tab, a refresh) is opened again, and carries on from where it stopped. */
  state = { open: ResumeStore.openAmong(this.props.items.map((item) => item.lessonKey)), auto: false };

  /** One place that changes which player is open, so the choice is remembered. */
  openOnly(key, auto = false) {
    if (this.state.open) ResumeStore.setOpen(this.state.open, false);
    if (key) ResumeStore.setOpen(key, true);
    this.setState({ open: key, auto });
  }

  toggle = (key) => this.openOnly(this.state.open === key ? null : key);

  /** After a video ends: play the next video in this list, else hand over to the page's own "next" (if it has one). */
  nextFor(index) {
    const { items, onNext, nextLabel } = this.props;
    const following = items.slice(index + 1).find((candidate) => candidate.kind !== 'pdf');
    if (following) return { label: `Next: ${following.title}`, go: () => this.openOnly(following.lessonKey, true) };
    return onNext ? { label: nextLabel || 'Next', go: onNext } : null;
  }

  render() {
    const { items, onToggleDone } = this.props;
    const { open } = this.state;

    return (
      <ul className="watch-list">
        {items.map((item, index) => (
          <li key={item.lessonKey} className={`watch-item ${item.done ? 'watch-done' : ''}`}>
            <div className="watch-head">
              <label className="task-check">
                <input type="checkbox" checked={item.done} onChange={() => onToggleDone(item)} />
                <span className="task-body">
                  <span className="task-title">{item.title}</span>
                  <span className="task-detail">{item.focus}</span>
                </span>
              </label>
              {item.kind === 'pdf' ? (
                <a className="btn btn-small" href={api.media.url(item.lessonKey)} target="_blank" rel="noreferrer">
                  Open PDF
                </a>
              ) : (
                <button type="button" className="btn btn-small btn-primary" onClick={() => this.toggle(item.lessonKey)}>
                  {open === item.lessonKey ? 'Close video' : '▶ Watch'}
                </button>
              )}
              <Badge tone={item.kind === 'pdf' ? 'warning' : 'info'}>{item.kind === 'pdf' ? 'PDF' : 'Video'}</Badge>
            </div>
            {item.kind !== 'pdf' && open !== item.lessonKey && <WatchedLine fraction={ResumeStore.progress(item.lessonKey)} />}
            {open === item.lessonKey && (
              (() => {
                const next = this.nextFor(index);
                return (
                  <LessonPlayer
                    key={item.lessonKey}
                    lessonKey={item.lessonKey}
                    title={item.title}
                    autoPlay={this.state.auto}
                    onFinished={() => !item.done && onToggleDone(item)}
                    onNext={next?.go}
                    nextLabel={next?.label}
                  />
                );
              })()
            )}
          </li>
        ))}
      </ul>
    );
  }
}
