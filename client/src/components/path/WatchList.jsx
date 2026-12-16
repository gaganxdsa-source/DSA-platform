import { Component } from 'react';
import { api } from '../../api/index.js';
import { Badge } from '../common/Badge.jsx';
import { LessonPlayer } from '../video/LessonPlayer.jsx';

/** The lectures that go with a step. One player open at a time. */
export class WatchList extends Component {
  state = { open: null };

  toggle = (key) => this.setState({ open: this.state.open === key ? null : key });

  render() {
    const { items, onToggleDone } = this.props;
    const { open } = this.state;

    return (
      <ul className="watch-list">
        {items.map((item) => (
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
            {open === item.lessonKey && (
              <LessonPlayer lessonKey={item.lessonKey} title={item.title} onFinished={() => !item.done && onToggleDone(item)} />
            )}
          </li>
        ))}
      </ul>
    );
  }
}
