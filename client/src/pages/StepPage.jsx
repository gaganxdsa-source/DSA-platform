import { Link } from 'react-router-dom';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { StepBlocks } from '../components/path/StepBlocks.jsx';
import { WatchList } from '../components/path/WatchList.jsx';
import { ChallengeList } from '../components/path/ChallengeList.jsx';
import { StepLinks } from '../models/StepLinks.js';
import { navigationService } from '../services/NavigationService.js';

const LEVEL_TONE = { Basic: 'easy', Intermediate: 'medium', Advanced: 'hard' };

/** One small step of the master path: learn, watch, practise. */
export class StepPage extends BasePage {
  constructor(props) {
    super(props);
    this.routePattern = navigationService.matches('/topics/:track/:slug') ? '/topics/:track/:slug' : '/path/:slug';
  }

  async load() {
    const { slug } = navigationService.params(this.routePattern);
    this.setState({ step: await api.path.step(slug) });
  }

  toggleLesson = async (item) => {
    await this.perform(async () => {
      await api.lessons.set(item.lessonKey, !item.done);
      const step = this.state.step;
      this.setState({ step: { ...step, watch: step.watch.map((entry) => (entry.lessonKey === item.lessonKey ? { ...entry, done: !item.done } : entry)) } });
    });
  };

  toggleStep = async () => {
    await this.perform(async () => {
      const step = this.state.step;
      await api.path.setStepDone(step.slug, !step.manualDone);
      this.setState({ step: { ...step, manualDone: !step.manualDone, done: !step.manualDone || step.challenges.every((item) => item.status === 'done') } });
    });
  };

  renderContent() {
    const { step } = this.state;
    const solved = step.challenges.filter((item) => item.status === 'done').length;

    return (
      <>
        <PageHeader
          title={step.title}
          subtitle={
            <span className="chip-row">
              <Badge tone="info">{step.track.title}</Badge>
              <Badge>
                Step {step.position} of {step.stepCount}
              </Badge>
              <Badge tone={LEVEL_TONE[step.level]}>{step.level}</Badge>
              {step.done && <Badge tone="success">Completed</Badge>}
            </span>
          }
          actions={
            <Link className="btn" to={StepLinks.back(step.track)}>
              All steps
            </Link>
          }
        />
        {this.renderNotice()}

        <Card className="card-goal">
          <strong><AppIcon name="goal" /> By the end of this step:</strong> {step.goal}
        </Card>

        <h2 className="section-title">1. Learn it</h2>
        <StepBlocks blocks={step.blocks} />

        {step.watch.length > 0 && (
          <>
            <h2 className="section-title">2. Watch it (your course videos)</h2>
            <Card subtitle="Tick each one as you finish. Videos open right here and split long lectures into short parts.">
              <WatchList items={step.watch} onToggleDone={this.toggleLesson} />
            </Card>
          </>
        )}

        <h2 className="section-title">3. Now you try it</h2>
        <Card title="Practice problems" subtitle={step.challenges.length ? `${solved} of ${step.challenges.length} solved. Write code, run it, then submit.` : undefined}>
          <ChallengeList challenges={step.challenges} stepSlug={step.slug} />
        </Card>

        {step.mistakes?.length > 0 && (
          <Card title={<><AppIcon name="warning" /> Mistakes to avoid</>} className="card-warning">
            <ul className="bullets">
              {step.mistakes.map((mistake) => (
                <li key={mistake}>{mistake}</li>
              ))}
            </ul>
          </Card>
        )}

        <div className="row-between step-footer">
          {step.previous ? (
            <Link className="btn" to={StepLinks.to(step.track, step.previous.slug)}>
              ← {step.previous.title}
            </Link>
          ) : (
            <span />
          )}
          <button type="button" className={`btn ${step.manualDone ? 'btn-success' : ''}`} onClick={this.toggleStep}>
            {step.manualDone ? 'Marked complete (undo)' : 'Mark step complete'}
          </button>
          {step.next ? (
            <Link className="btn btn-primary" to={StepLinks.to(step.track, step.next.slug)}>
              {step.next.title} →
            </Link>
          ) : (
            <Link className="btn btn-primary" to={StepLinks.back(step.track)}>
              {step.track.group === 'topics' ? 'Back to the topic' : 'Back to the path'}
            </Link>
          )}
        </div>
      </>
    );
  }
}
