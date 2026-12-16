import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { Card } from '../components/common/Card.jsx';
import { ProblemStatement } from '../components/problems/ProblemStatement.jsx';
import { HintsPanel } from '../components/problems/HintsPanel.jsx';
import { SolutionPanel } from '../components/problems/SolutionPanel.jsx';
import { ProgressControls } from '../components/problems/ProgressControls.jsx';
import { PracticeTimer } from '../components/problems/PracticeTimer.jsx';
import { StatusBadge } from '../components/problems/StatusBadge.jsx';
import { RichText } from '../components/common/RichText.jsx';
import { CodePlayground } from '../components/code/CodePlayground.jsx';
import { BackButton } from '../components/common/BackButton.jsx';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { StepLinks } from '../models/StepLinks.js';
import { navigationService } from '../services/NavigationService.js';

export class ProblemDetailPage extends BasePage {
  state = { ...this.state, fullscreen: false, leftWidth: Math.round(window.innerWidth * 0.44) };

  toggleFullscreen = () => this.setState({ fullscreen: !this.state.fullscreen });

  onKey = (event) => {
    if (event.key === 'Escape' && this.state.fullscreen) this.setState({ fullscreen: false });
  };

  componentDidMount() {
    super.componentDidMount();
    window.addEventListener('keydown', this.onKey);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.onKey);
    super.componentWillUnmount();
  }

  /** Drag the bar between the problem and the compiler to change how wide each one is. */
  startDrag = (event) => {
    event.preventDefault();
    const startX = event.clientX;
    const start = this.state.leftWidth;
    const move = (moveEvent) => this.setState({ leftWidth: Math.max(320, Math.min(window.innerWidth - 420, start + moveEvent.clientX - startX)) });
    const stop = () => {
      document.body.classList.remove('is-dragging');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', stop);
    };
    document.body.classList.add('is-dragging');
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', stop);
  };

  routePattern = '/problems/:slug';

  async load() {
    const { slug } = navigationService.params(this.routePattern);
    const stepSlug = navigationService.search.get('step');
    const [problem, all, catalog, step] = await Promise.all([
      api.problems.get(slug),
      api.problems.list(),
      TopicCatalog.load(),
      this.loadStep(stepSlug),
    ]);

    // Opened from a path step: previous / next stay inside that step, and we can go back to it.
    const inStep = step && step.challenges.some((item) => item.slug === slug) ? step : null;
    const list = inStep ? inStep.challenges : all;
    const index = list.findIndex((item) => item.slug === slug);
    this.setState({
      problem,
      catalog,
      step: inStep,
      previous: index > 0 ? list[index - 1] : null,
      next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
    });
  }

  async loadStep(stepSlug) {
    if (!stepSlug) return null;
    try {
      return await api.path.step(stepSlug);
    } catch {
      return null;
    }
  }

  /** Link to another problem, keeping the step we came from. */
  problemLink(slug) {
    const { step } = this.state;
    return step ? `/problems/${slug}?step=${encodeURIComponent(step.slug)}` : `/problems/${slug}`;
  }

  markSolved = () => {
    const { problem, step } = this.state;
    this.setState({
      problem: { ...problem, status: 'done' },
      step: step ? { ...step, challenges: step.challenges.map((item) => (item.slug === problem.slug ? { ...item, status: 'done' } : item)) } : step,
    });
  };

  markAttempted = () => {
    const { problem } = this.state;
    if (problem.status === 'todo') this.setState({ problem: { ...problem, status: 'in-progress' } });
  };

  saveProgress = async (changes) => {
    await this.perform(async () => {
      const saved = await api.problems.saveProgress(this.state.problem.slug, changes);
      this.setState({ problem: { ...this.state.problem, ...saved } });
    });
  };

  /** Shows which step this problem belongs to, with one-click ways back. */
  renderStepBar(step, problem, next) {
    const solved = step.challenges.filter((item) => item.status === 'done').length;
    const justSolved = problem.status === 'done';
    return (
      <Card className={`step-return ${justSolved ? 'step-return-done' : ''}`}>
        <div className="row-between">
          <div>
            <strong>{justSolved ? 'Solved! ' : ''}</strong>
            You are practising <Link to={StepLinks.to(step.track, step.slug)}>{step.title}</Link>
            <span className="muted">
              {' '}
              ({solved} of {step.challenges.length} problems solved)
            </span>
          </div>
          <div className="page-actions">
            <Link className="btn btn-primary btn-small" to={StepLinks.to(step.track, step.slug)}>
              ← Back to {step.title}
            </Link>
            {next && (
              <Link className="btn btn-small" to={this.problemLink(next.slug)}>
                Next problem in this step
              </Link>
            )}
          </div>
        </div>
      </Card>
    );
  }

  renderContent() {
    const { problem, catalog, previous, next, step } = this.state;
    return (
      <div className={`pw ${this.state.fullscreen ? 'pw-full' : ''}`} style={{ '--pw-left': `${this.state.leftWidth}px` }}>
        <div className="pw-left">
          <header className="pw-head">
            <div>
              <BackButton to={step ? StepLinks.back(step.track) : undefined} />
              <h1>{problem.title}</h1>
              <span className="chip-row">
                <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
                {catalog.titleOf(problem.topic) && <Badge tone="info">{catalog.titleOf(problem.topic)}</Badge>}
                <StatusBadge status={problem.status} />
              </span>
            </div>
            <div className="page-actions">
              {step ? (
                <Link className="btn btn-small btn-primary" to={StepLinks.back(step.track)}>
                  <AppIcon name="back" /> Road
                </Link>
              ) : (
                <Link className="btn btn-small" to="/problems">
                  <AppIcon name="list" /> All
                </Link>
              )}
              {previous && (
                <Link className="btn btn-small" to={this.problemLink(previous.slug)} title="Previous problem">
                  <AppIcon name="prev" />
                </Link>
              )}
              {next && (
                <Link className="btn btn-small" to={this.problemLink(next.slug)} title="Next problem">
                  <AppIcon name="next" />
                </Link>
              )}
            </div>
          </header>
          {this.renderNotice()}
          {step && this.renderStepBar(step, problem, next)}
          {problem.simple && (
            <Card title={<><AppIcon name="idea" /> In simple words</>} className="card-simple">
              <RichText text={problem.simple} />
            </Card>
          )}
          <Card title="Problem">
            <ProblemStatement problem={problem} topicTitle={null} hideBadges />
          </Card>
          <ProgressControls problem={problem} onSave={this.saveProgress} />
          <HintsPanel problem={problem} />
          <SolutionPanel problem={problem} />
          <Card title={<><AppIcon name="read" /> Revise the pattern</>}>
            <p className="muted">Read the cheat sheet for this topic before moving on.</p>
            <Link className="btn btn-small" to={`/notes/${problem.topic}`}>
              Open notes
            </Link>
          </Card>
        </div>
        <div className="pw-divider" onPointerDown={this.startDrag} role="separator" aria-orientation="vertical" title="Drag to change the compiler width" />
        <div className="pw-right">
          <CodePlayground fullscreen={this.state.fullscreen} onToggleFullscreen={this.toggleFullscreen} problem={problem} onSolved={this.markSolved} onAttempted={this.markAttempted} timer={<PracticeTimer compact resetKey={problem.slug} />} />
        </div>
      </div>
    );
  }
}
