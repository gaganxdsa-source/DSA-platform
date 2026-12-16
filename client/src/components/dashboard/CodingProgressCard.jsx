import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { ProgressBar } from '../common/ProgressBar.jsx';

export class CodingProgressCard extends Component {
  render() {
    const { problems, topicTitle } = this.props;
    const tones = { Easy: 'success', Medium: 'warning', Hard: 'danger' };
    const weakest = Object.entries(problems.byTopic)
      .filter(([, row]) => row.solved < row.total)
      .sort((a, b) => a[1].solved / a[1].total - b[1].solved / b[1].total)
      .slice(0, 4);

    return (
      <Card
        title="Coding practice"
        subtitle={`${problems.solved} of ${problems.total} problems solved`}
        actions={
          <Link className="btn btn-small" to="/problems">
            Open problems
          </Link>
        }
      >
        {Object.entries(problems.byDifficulty).map(([difficulty, row]) => (
          <ProgressBar key={difficulty} label={difficulty} value={row.solved} max={row.total} tone={tones[difficulty]} />
        ))}
        {weakest.length > 0 && (
          <>
            <h3 className="mini-title">Least practised topics</h3>
            <div className="chip-row">
              {weakest.map(([slug, row]) => (
                <Link key={slug} className="chip" to={`/problems?topic=${slug}`}>
                  {topicTitle(slug)} {row.solved}/{row.total}
                </Link>
              ))}
            </div>
          </>
        )}
      </Card>
    );
  }
}
