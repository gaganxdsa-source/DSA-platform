import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { StatTile } from '../common/StatTile.jsx';
import { Badge } from '../common/Badge.jsx';

export class MockResult extends Component {
  render() {
    const { mock, onBack } = this.props;
    const percent = mock.maxScore ? mock.score / mock.maxScore : 0;
    return (
      <>
        <div className="stat-grid">
          <StatTile label="Score" value={`${mock.score}/${mock.maxScore}`} tone={percent >= 0.5 ? 'success' : 'warning'} />
          <StatTile label="Solved" value={`${mock.problems.filter((problem) => problem.solved).length}/${mock.problems.length}`} tone="info" />
        </div>
        <Card title="Per problem" subtitle="Open each problem to study the approach, then redo the ones you missed from scratch.">
          <ul className="plain-list">
            {mock.problems.map((problem) => (
              <li key={problem.slug} className="row-between">
                <span>
                  <Link to={`/problems/${problem.slug}`}>{problem.title}</Link>{' '}
                  <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
                </span>
                <span>
                  {problem.solved ? `Solved in ${problem.minutesTaken} min` : 'Not solved'} ({problem.solved ? problem.maxMarks : 0}/{problem.maxMarks})
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <button type="button" className="btn btn-primary" onClick={onBack}>
          Back to mock lobby
        </button>
      </>
    );
  }
}
