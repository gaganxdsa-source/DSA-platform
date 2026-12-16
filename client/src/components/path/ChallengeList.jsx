import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../common/Badge.jsx';
import { StatusBadge } from '../problems/StatusBadge.jsx';

export class ChallengeList extends Component {
  render() {
    const { challenges, stepSlug } = this.props;
    const suffix = stepSlug ? `?step=${encodeURIComponent(stepSlug)}` : '';
    if (!challenges.length) return <p className="muted">No coding problems in this step. Do the pen-and-paper questions from the PDF instead.</p>;
    return (
      <ol className="challenge-list">
        {challenges.map((challenge) => (
          <li key={challenge.slug}>
            <Link to={`/problems/${challenge.slug}${suffix}`} className="challenge-row">
              <span className="problem-title">{challenge.title}</span>
              <span className="problem-meta">
                <Badge tone={Badge.toneForDifficulty(challenge.difficulty)}>{challenge.difficulty}</Badge>
                <StatusBadge status={challenge.status} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    );
  }
}
