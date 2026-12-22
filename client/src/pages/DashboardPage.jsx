import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { StatTile } from '../components/common/StatTile.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';
import { WeakTopicsCard } from '../components/dashboard/WeakTopicsCard.jsx';
import { CodingProgressCard } from '../components/dashboard/CodingProgressCard.jsx';
import { MockHistoryCard } from '../components/dashboard/MockHistoryCard.jsx';
import { PhaseOverview } from '../components/dashboard/PhaseOverview.jsx';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { Formatter } from '../models/Formatter.js';
import { sessionService } from '../services/SessionService.js';

export class DashboardPage extends BasePage {
  async load() {
    const [data, catalog, tracks] = await Promise.all([api.dashboard.get(), TopicCatalog.load(), api.path.roadTracks()]);
    this.setState({ data, catalog, tracks });
  }

  renderContent() {
    const { data, catalog } = this.state;
    const { problems, quiz, flashcards, lessons, mocks, path } = data;
    const name = sessionService.user?.name?.split(' ')[0];

    return (
      <>
        <PageHeader back={false} title={name ? `Welcome back, ${name}!` : 'Welcome back!'} subtitle="Learn engineering concepts one small step at a time." />
        {this.renderNotice()}

        <section className="hero">
          <div>
            <p className="hero-kicker">Keep your momentum</p>
            <h2>
              {path.done} of {path.total} steps done
            </h2>
            <p className="muted-on-dark">
              Learn a concept, watch the short lecture, then solve a problem on it. Small wins add up: finish one step, then pick the next.
              A working brute force beats a perfect idea you never wrote down.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/path">
                Continue learning
              </Link>
              <Link className="btn btn-light" to="/mock">
                Take a mock test
              </Link>
            </div>
          </div>
        </section>

        <div className="stat-grid">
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
          subtitle="Step by step from the basics. Short videos, simple explanations and coding practice with hidden tests."
          actions={
            <Link className="btn btn-primary" to="/path">
              Open the path
            </Link>
          }
        >
          <ProgressBar value={path.done} max={path.total} tone="success" label="Steps completed" />
        </Card>

        <PhaseOverview tracks={this.state.tracks} />

        <WeakTopicsCard topics={quiz.weakTopics} />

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
            <Link className="btn" to="/notes/problem-solving-strategy">
              Problem-solving strategy
            </Link>
          </div>
        </Card>
      </>
    );
  }
}
