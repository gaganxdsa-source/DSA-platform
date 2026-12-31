import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { ProgressBar } from '../common/ProgressBar.jsx';
import { AppIcon } from '../common/AppIcon.jsx';
import { StudyOrder, Courses } from '../../models/StudyOrder.js';

/** How far you are in each study phase, with a mini bar for every topic inside it. */
export class PhaseOverview extends Component {
  static count(track) {
    return { done: track.sections.filter((section) => section.done).length, total: track.sections.length };
  }

  renderPhase(phase) {
    const counts = phase.tracks.map(({ track }) => PhaseOverview.count(track));
    const done = counts.reduce((sum, item) => sum + item.done, 0);
    const total = counts.reduce((sum, item) => sum + item.total, 0);
    const percent = total ? Math.round((done / total) * 100) : 0;
    return (
      <div key={phase.name} className={`phase-row ${percent === 100 ? 'phase-done' : ''}`}>
        <div className="row-between">
          <strong>{phase.name}</strong>
          <span className="muted">{percent}%</span>
        </div>
        <ProgressBar value={done} max={total} tone="success" />
        <div className="chip-row phase-topics">
          {phase.tracks.map(({ track, number }, index) => (
            <Link key={track.id} className="phase-topic" to={`/topics/${track.id}`} title={`${counts[index].done} of ${counts[index].total} sections`}>
              <AppIcon topic={track.id} /> {number}. {track.title} <span className="muted">{counts[index].done}/{counts[index].total}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  render() {
    const phases = StudyOrder.phases(Courses.dsa(this.props.tracks));
    const all = phases.flatMap((phase) => phase.tracks.map(({ track }) => PhaseOverview.count(track)));
    const done = all.reduce((sum, item) => sum + item.done, 0);
    const total = all.reduce((sum, item) => sum + item.total, 0);
    return (
      <Card
        title="Study phases"
        subtitle={`${done} of ${total} sections finished across all topics`}
        actions={<Link className="btn btn-small" to="/dsa">All topics</Link>}
      >
        <div className="phase-list">{phases.map((phase) => this.renderPhase(phase))}</div>
      </Card>
    );
  }
}
