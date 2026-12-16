import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { QuizSetup } from '../components/quiz/QuizSetup.jsx';
import { QuestionView } from '../components/quiz/QuestionView.jsx';
import { QuestionNavigator } from '../components/quiz/QuestionNavigator.jsx';
import { QuizResult } from '../components/quiz/QuizResult.jsx';
import { QuizSession } from '../models/QuizSession.js';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { Formatter } from '../models/Formatter.js';
import { navigationService } from '../services/NavigationService.js';

/** Three phases in one page: setup -> running -> result. */
export class QuizPage extends BasePage {
  session = null;

  async load() {
    const catalog = await TopicCatalog.load();
    const query = navigationService.search;
    this.setState({
      catalog,
      phase: 'setup',
      starting: false,
      result: null,
      config: {
        topics: navigationService.listParam('topics'),
        count: Number(query.get('count')) || 15,
        difficulty: '',
        mode: 'practice',
      },
    });
  }

  onUnmount() {
    clearInterval(this.timer);
  }

  setConfig = (config) => this.setState({ config });

  start = async () => {
    this.setState({ starting: true });
    await this.perform(async () => {
      const { config } = this.state;
      const questions = await api.quizzes.start({ topics: config.topics, difficulty: config.difficulty, count: config.count });
      this.session = new QuizSession(questions, { mode: config.mode });
      this.setState({ phase: 'running' });
      if (this.session.mode === 'timed') {
        this.timer = setInterval(() => this.tick(), 1000);
      }
    });
    this.setState({ starting: false });
  };

  tick() {
    if (this.session.remainingSec === 0) {
      this.finish();
    } else {
      this.forceUpdate();
    }
  }

  select = async (optionIndex) => {
    const question = this.session.current;
    this.session.select(question, optionIndex);
    this.forceUpdate();
    if (this.session.mode === 'practice') {
      await this.perform(async () => {
        const feedback = await api.quizzes.check(question.id, optionIndex);
        this.session.storeFeedback(question, feedback);
        this.forceUpdate();
      });
    }
  };

  jump = (index) => {
    this.session.goTo(index);
    this.forceUpdate();
  };

  finish = async () => {
    clearInterval(this.timer);
    await this.perform(async () => {
      const result = await api.quizzes.submit(this.session.toSubmission());
      this.setState({ phase: 'result', result });
    });
  };

  restart = () => {
    this.session = null;
    this.reload();
  };

  renderRunning() {
    const { session } = this;
    const { catalog } = this.state;
    const question = session.current;
    const remaining = session.remainingSec;

    return (
      <>
        <PageHeader
          title={session.mode === 'timed' ? 'Timed quiz' : 'Practice quiz'}
          subtitle={`${session.answeredCount} of ${session.total} answered`}
          actions={
            remaining !== null && <span className={`timer-value ${remaining < 60 ? 'timer-danger' : ''}`}>{Formatter.clock(remaining)}</span>
          }
        />
        {this.renderNotice()}
        <QuestionNavigator session={session} onJump={this.jump} />
        <QuestionView
          question={question}
          number={session.index + 1}
          total={session.total}
          selected={session.selectedFor(question)}
          feedback={session.feedbackFor(question)}
          locked={session.isLocked(question)}
          topicTitle={catalog.titleOf(question.topic)}
          onSelect={this.select}
        />
        <div className="row-between">
          <button type="button" className="btn" disabled={session.index === 0} onClick={() => this.jump(session.index - 1)}>
            Previous
          </button>
          <div className="chip-row">
            {!session.isLast && (
              <button type="button" className="btn btn-primary" onClick={() => this.jump(session.index + 1)}>
                Next
              </button>
            )}
            <button type="button" className={`btn ${session.isLast ? 'btn-primary' : ''}`} onClick={this.finish}>
              Finish and see results
            </button>
          </div>
        </div>
      </>
    );
  }

  renderContent() {
    const { phase, catalog, config, starting, result } = this.state;

    if (phase === 'running' && this.session) return this.renderRunning();

    if (phase === 'result' && result) {
      return (
        <>
          <PageHeader title="Quiz results" />
          <QuizResult result={result} catalog={catalog} onRestart={this.restart} />
        </>
      );
    }

    return (
      <>
        <PageHeader title="MCQ quiz" subtitle="Quick checks on complexity, data structures, OOP, DBMS, OS and networks." />
        {this.renderNotice()}
        <Card className="card-note">
          <p>
            <strong>Practice mode</strong> shows the answer and explanation immediately. <strong>Timed mode</strong> hides
            everything until you finish, like a real test.
          </p>
        </Card>
        <QuizSetup config={config} groups={catalog.groups()} onChange={this.setConfig} onStart={this.start} starting={starting} />
      </>
    );
  }
}
