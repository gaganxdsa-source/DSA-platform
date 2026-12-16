import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { StatTile } from '../components/common/StatTile.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';
import { ExamCountdown } from '../components/layout/ExamCountdown.jsx';
import { PlanTaskRow } from '../components/plan/PlanTaskRow.jsx';
import { WeakTopicsCard } from '../components/dashboard/WeakTopicsCard.jsx';
import { CodingProgressCard } from '../components/dashboard/CodingProgressCard.jsx';
import { MockHistoryCard } from '../components/dashboard/MockHistoryCard.jsx';
import { PhaseOverview } from '../components/dashboard/PhaseOverview.jsx';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { Formatter } from '../models/Formatter.js';

export class DashboardPage extends BasePage {
  async load() {
    const [data, catalog, tracks] = await Promise.all([api.dashboard.get(), TopicCatalog.load(), api.path.roadTracks()]);
    this.setState({ data, catalog, tracks });
  }

  toggleTask = async (task) => {
    await this.perform(async () => {
      await api.plan.setTask(task.key, !task.done);
      await this.refreshQuietly();
    });
  };

  async refreshQuietly() {
    const data = await api.dashboard.get();
    if (this.mounted) this.setState({ data });
  }

  renderContent() {
    const { data, catalog } = this.state;
    const { exam, plan, problems, quiz, flashcards, lessons, mocks, path } = data;
    const today = plan.today;

    return (
      <>
        <PageHeader back={false} title="Let's crack Infosys!" subtitle="Specialist Programmer / Digital Specialist Engineer assessment" />
        {this.renderNotice()}

        <section className="hero">
          <div>
            <p className="hero-kicker">Reporting time: {Formatter.dateTime(exam.examDate)}</p>
            <h2>
              {exam.daysRemaining} day{exam.daysRemaining === 1 ? '' : 's'} to go
            </h2>
            <p className="muted-on-dark">
              Every problem you solve today is one less surprise on exam day. Small wins add up: finish one task, then pick the next.
              Remember: a working brute force beats a perfect idea.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/plan">
                Open today's plan
              </Link>
              <Link className="btn btn-light" to="/mock">
                Take a mock
              </Link>
            </div>
          </div>
          <ExamCountdown examDate={exam.examDate} variant="hero" />
        </section>

        <div className="stat-grid">
          <StatTile label="Plan tasks done" value={`${plan.done}/${plan.total}`} tone="primary" />
          <StatTile label="Problems solved" value={`${problems.solved}/${problems.total}`} tone="success" />
          <StatTile
            label="MCQ accuracy"
            value={quiz.answered ? Formatter.percent(quiz.accuracy) : '-'}
            hint={`${quiz.answered} answered`}
            tone="info"
          />
          <StatTile label="Flashcards due" value={flashcards.due} hint={`${flashcards.mastered} mastered`} tone="warning" />
          <StatTile label="Course items done" value={`${lessons.done}/${lessons.total}`} tone="neutral" />
        </div>

        <Card
          className="card-highlight"
          title="Master Path: Recursion, Backtracking, DP"
          subtitle="Step by step from the basics. Short videos, simple explanations and Infosys-style coding practice."
          actions={
            <Link className="btn btn-primary" to="/path">
              Open the path
            </Link>
          }
        >
          <ProgressBar value={path.done} max={path.total} tone="success" label="Steps completed" />
        </Card>

        <PhaseOverview tracks={this.state.tracks} />

        <div className="two-col">
          <Card
            title={today ? `Today: ${today.label}` : 'Plan'}
            subtitle={today?.theme}
            actions={
              <Link className="btn btn-small" to="/plan">
                Full plan
              </Link>
            }
          >
            {today ? (
              <>
                <ProgressBar value={today.doneCount} max={today.tasks.length} tone="success" />
                <ul className="task-list">
                  {today.tasks.map((task) => (
                    <PlanTaskRow key={task.key} task={task} onToggle={this.toggleTask} compact />
                  ))}
                </ul>
              </>
            ) : (
              <p className="muted">No plan found.</p>
            )}
          </Card>
          <WeakTopicsCard topics={quiz.weakTopics} />
        </div>

        <div className="two-col">
          <CodingProgressCard problems={problems} topicTitle={(slug) => catalog.titleOf(slug)} />
          <MockHistoryCard mocks={mocks} />
        </div>

        <Card title="Quick actions">
          <div className="chip-row">
            <Link className="btn" to="/quiz">
              Take an MCQ quiz
            </Link>
            <Link className="btn" to="/flashcards">
              Review {flashcards.due} flashcards
            </Link>
            <Link className="btn" to="/problems?status=todo">
              Pick an unsolved problem
            </Link>
            <Link className="btn" to="/notes/exam-strategy">
              Exam-day strategy
            </Link>
          </div>
        </Card>
      </>
    );
  }
}
