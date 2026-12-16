import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { StatTile } from '../common/StatTile.jsx';
import { ProgressBar } from '../common/ProgressBar.jsx';
import { Badge } from '../common/Badge.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';
import { Formatter } from '../../models/Formatter.js';

export class QuizResult extends Component {
  state = { onlyWrong: false };

  render() {
    const { result, catalog, onRestart } = this.props;
    const percent = result.total ? result.correct / result.total : 0;
    const tone = percent >= 0.7 ? 'success' : percent >= 0.4 ? 'warning' : 'danger';
    const details = this.state.onlyWrong ? result.details.filter((detail) => !detail.isCorrect) : result.details;
    const weak = Object.entries(result.byTopic).filter(([, row]) => row.correct / row.total < 0.7);

    return (
      <>
        <div className="stat-grid">
          <StatTile label="Score" value={`${result.correct}/${result.total}`} hint={Formatter.percent(percent)} tone={tone} />
          <StatTile label="Skipped" value={result.skipped} tone="neutral" />
          <StatTile label="Topics covered" value={Object.keys(result.byTopic).length} tone="info" />
        </div>

        <Card title="By topic">
          {Object.entries(result.byTopic).map(([slug, row]) => (
            <ProgressBar key={slug} label={catalog.titleOf(slug)} value={row.correct} max={row.total} tone={row.correct / row.total >= 0.7 ? 'success' : 'danger'} />
          ))}
          {weak.length > 0 && (
            <div className="chip-row">
              {weak.map(([slug]) => (
                <Link key={slug} className="chip" to={`/notes/${slug}`}>
                  Revise {catalog.titleOf(slug)}
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card
          title="Review answers"
          actions={
            <label className="inline-check">
              <input type="checkbox" checked={this.state.onlyWrong} onChange={(event) => this.setState({ onlyWrong: event.target.checked })} />
              Only the ones I missed
            </label>
          }
        >
          <ol className="review-list">
            {details.map((detail) => (
              <li key={detail.question} className={detail.isCorrect ? 'review-ok' : 'review-bad'}>
                <div className="row-between">
                  <strong>{detail.text}</strong>
                  <Badge tone={detail.isCorrect ? 'success' : 'hard'}>{detail.isCorrect ? 'Correct' : detail.selectedIndex === null ? 'Skipped' : 'Wrong'}</Badge>
                </div>
                {detail.code && <CodeBlock code={detail.code} lang="code" />}
                <p className="muted">
                  Your answer: {detail.selectedIndex === null ? 'none' : detail.options[detail.selectedIndex]}
                  {!detail.isCorrect && (
                    <>
                      <br />
                      Correct answer: <strong>{detail.options[detail.correctIndex]}</strong>
                    </>
                  )}
                </p>
                <p>{detail.explanation}</p>
              </li>
            ))}
          </ol>
        </Card>

        <div className="chip-row">
          <button type="button" className="btn btn-primary" onClick={onRestart}>
            New quiz
          </button>
          <Link className="btn" to="/">
            Back to dashboard
          </Link>
        </div>
      </>
    );
  }
}
