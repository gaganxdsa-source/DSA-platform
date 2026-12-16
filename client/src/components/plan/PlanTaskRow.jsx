import { Component } from 'react';
import { Link } from 'react-router-dom';
import { PlanLink } from '../../models/PlanLink.js';
import { Formatter } from '../../models/Formatter.js';

/** One checkbox row in the study plan. */
export class PlanTaskRow extends Component {
  render() {
    const { task, onToggle, compact = false } = this.props;
    const link = new PlanLink(task.link);
    return (
      <li className={`task ${task.done ? 'task-done' : ''}`}>
        <label className="task-check">
          <input type="checkbox" checked={task.done} onChange={() => onToggle(task)} />
          <span className="task-body">
            <span className="task-title">{task.title}</span>
            {!compact && task.detail && <span className="task-detail">{task.detail}</span>}
          </span>
        </label>
        <div className="task-meta">
          <span className="muted">{Formatter.minutes(task.minutes)}</span>
          {link.isNavigable && (
            <Link className="btn btn-small" to={link.route}>
              {link.label}
            </Link>
          )}
        </div>
      </li>
    );
  }
}
