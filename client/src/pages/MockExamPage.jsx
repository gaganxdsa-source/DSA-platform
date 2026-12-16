import { notifications } from '../services/NotificationService.js';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { MockLobby } from '../components/mock/MockLobby.jsx';
import { MockRunner } from '../components/mock/MockRunner.jsx';
import { MockResult } from '../components/mock/MockResult.jsx';
import { MockSessionStore } from '../models/MockSessionStore.js';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { Formatter } from '../models/Formatter.js';

/** Simulated 3-problem coding test with a countdown. Survives page refreshes. */
export class MockExamPage extends BasePage {
  async load() {
    const [history, catalog] = await Promise.all([api.mocks.history(), TopicCatalog.load()]);
    const active = MockSessionStore.load();
    const problems = active ? await Promise.all(active.problems.map((problem) => api.problems.get(problem.slug))) : [];
    this.setState({
      history,
      catalog,
      active,
      problems: active ? problems.map((detail, index) => ({ ...detail, maxMarks: active.problems[index].maxMarks })) : [],
      phase: active ? 'running' : 'lobby',
      durationMin: 180,
      starting: false,
      finishedMock: null,
      now: Date.now(),
    });
    if (active) this.startTicking();
  }

  onUnmount() {
    clearInterval(this.timer);
  }

  startTicking() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.setState({ now: Date.now() });
      if (this.remainingSec() <= 0) this.finish();
    }, 1000);
  }

  remainingSec() {
    const { active, now } = this.state;
    return Math.max(0, Math.floor((active.startedAt + active.durationMin * 60_000 - now) / 1000));
  }

  start = async () => {
    this.setState({ starting: true });
    await this.perform(async () => {
      const mock = await api.mocks.start(this.state.durationMin);
      MockSessionStore.save({
        mockId: mock._id,
        startedAt: Date.now(),
        durationMin: mock.durationMin,
        problems: mock.problems.map(({ slug, title, difficulty, maxMarks }) => ({ slug, title, difficulty, maxMarks })),
        solved: {},
      });
      await this.load();
    });
    this.setState({ starting: false });
  };

  toggleSolved = (slug) => {
    const active = { ...this.state.active, solved: { ...this.state.active.solved } };
    if (slug in active.solved) {
      delete active.solved[slug];
      notifications.toast('Unmarked. It will not count unless you mark it again.');
    } else {
      notifications.success('Marked as solved.');
      active.solved[slug] = Math.max(1, Math.round((Date.now() - active.startedAt) / 60_000));
    }
    MockSessionStore.save(active);
    this.setState({ active });
  };

  finish = async () => {
    if (this.finishing) return;
    this.finishing = true;
    clearInterval(this.timer);
    const { active } = this.state;
    await this.perform(async () => {
      const results = active.problems.map((problem) => ({
        slug: problem.slug,
        solved: problem.slug in active.solved,
        minutesTaken: active.solved[problem.slug] || 0,
      }));
      const finishedMock = await api.mocks.finish(active.mockId, results);
      MockSessionStore.clear();
      notifications.success('Mock test finished. Here is your result.');
      this.setState({ phase: 'finished', finishedMock, history: await api.mocks.history() });
    });
    this.finishing = false;
  };

  confirmFinish = async () => {
    const unsolved = this.state.problems.length - Object.keys(this.state.active.solved).length;
    const ok = await notifications.confirm({
      title: 'Finish the mock test?',
      message: unsolved ? `${unsolved} problem${unsolved === 1 ? ' is' : 's are'} not marked solved and will score zero.` : 'All problems are marked solved.',
      confirmLabel: 'Finish test',
      cancelLabel: 'Keep going',
      tone: 'danger',
    });
    if (ok) this.finish();
  };

  backToLobby = () => this.reload();

  renderRunning() {
    const { problems, active, catalog } = this.state;
    const remaining = this.remainingSec();
    return (
      <>
        <PageHeader
          title="Mock test in progress"
          subtitle={`${Object.keys(active.solved).length} of ${problems.length} marked solved`}
          actions={
            <>
              <span className={`timer-value ${remaining < 600 ? 'timer-danger' : ''}`}>{Formatter.clock(remaining)}</span>
              <button type="button" className="btn btn-danger" onClick={this.confirmFinish}>
                Finish test
              </button>
            </>
          }
        />
        {this.renderNotice()}
        <MockRunner problems={problems} solved={active.solved} catalog={catalog} onToggleSolved={this.toggleSolved} />
      </>
    );
  }

  renderContent() {
    const { phase, history, durationMin, starting, finishedMock } = this.state;

    if (phase === 'running') return this.renderRunning();

    if (phase === 'finished') {
      return (
        <>
          <PageHeader title="Mock test result" />
          <MockResult mock={finishedMock} onBack={this.backToLobby} />
        </>
      );
    }

    return (
      <>
        <PageHeader title="Mock coding test" subtitle="Practise the real format: 3 problems, one clock." />
        {this.renderNotice()}
        <MockLobby
          history={history}
          durationMin={durationMin}
          onDurationChange={(value) => this.setState({ durationMin: Number(value) })}
          onStart={this.start}
          starting={starting}
        />
      </>
    );
  }
}
