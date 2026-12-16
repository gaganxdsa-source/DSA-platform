import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { Badge } from '../common/Badge.jsx';
import { ProgressBar } from '../common/ProgressBar.jsx';
import { PlanTaskRow } from './PlanTaskRow.jsx';
import { Formatter } from '../../models/Formatter.js';

export class PlanDay extends Component {
  render() {
    const { day, onToggle } = this.props;
    return (
      <Card
        className={day.isToday ? 'card-highlight' : ''}
        title={`${day.label}${day.isToday ? '  (today)' : ''}`}
        subtitle={day.theme}
        actions={<Badge tone="info">{Formatter.minutes(day.totalMinutes)} planned</Badge>}
      >
        <ProgressBar value={day.doneCount} max={day.tasks.length} tone="success" />
        <ul className="task-list">
          {day.tasks.map((task) => (
            <PlanTaskRow key={task.key} task={task} onToggle={onToggle} />
          ))}
        </ul>
      </Card>
    );
  }
}
