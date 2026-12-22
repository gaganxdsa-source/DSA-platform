import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';

const LEVEL_TONE = { Basic: 'easy', Intermediate: 'medium', Advanced: 'hard' };

/** Overview of the Recursion -> Backtracking -> DP path. */
export class PathPage extends BasePage {
  async load() {
    this.setState({ tracks: await api.path.overview() });
  }

  nextStep() {
    for (const track of this.state.tracks) {
      const step = track.steps.find((candidate) => !candidate.done);
      if (step) return step;
    }
    return null;
  }

  renderTrack(track) {
    return (
      <Card key={track.id} className={`track track-${track.colour}`} title={track.title} subtitle={track.tagline}>
        <ProgressBar value={track.doneCount} max={track.stepCount} tone="success" label="Steps completed" />
        <ol className="stepper">
          {track.steps.map((step) => (
            <li key={step.slug}>
              <Link to={`/path/${step.slug}`} className={`step-row ${step.done ? 'step-done' : ''}`}>
                <span className="step-number">{step.done ? '✓' : step.order}</span>
                <span className="step-text">
                  <strong>{step.title}</strong>
                  <span className="muted">{step.total ? `${step.solved}/${step.total} problems solved` : 'Watch and revise'}</span>
                </span>
                <Badge tone={LEVEL_TONE[step.level]}>{step.level}</Badge>
              </Link>
            </li>
          ))}
        </ol>
      </Card>
    );
  }

  renderContent() {
    const { tracks } = this.state;
    const next = this.nextStep();
    return (
      <>
        <PageHeader title="Master Path" subtitle="Recursion, Backtracking and DP, from the very basics to advanced level. One small step at a time." />

        <Card className="card-highlight">
          <div className="row-between">
            <div>
              <h2 className="card-title">{next ? 'Continue where you left off' : 'You finished the whole path. Revise and take a mock!'}</h2>
              {next && <p className="muted">Next up: {next.title}</p>}
            </div>
            {next && (
              <Link className="btn btn-primary" to={`/path/${next.slug}`}>
                Start this step
              </Link>
            )}
          </div>
        </Card>

        <Card className="card-note" title="How each step works">
          <ol className="how-list">
            <li>Read the short explanation (2 minutes).</li>
            <li>Watch the matching part of your course videos (they play right here, in short parts).</li>
            <li>Solve the problems. Write code, press Run, then Submit to check against hidden tests, like an online judge.</li>
            <li>Move on only when the problems turn green.</li>
          </ol>
        </Card>

        <div className="stack">{tracks.map((track) => this.renderTrack(track))}</div>
      </>
    );
  }
}
