import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { WatchList } from '../components/path/WatchList.jsx';
import { ChallengeList } from '../components/path/ChallengeList.jsx';
import { PdfCoding } from '../components/code/PdfCoding.jsx';
import { PdfSolutions } from '../components/code/PdfSolutions.jsx';
import { PdfQuestions } from '../models/PdfQuestions.js';
import { AppIcon } from '../components/common/AppIcon.jsx';
import { bookmarkService } from '../services/BookmarkService.js';
import { notifications } from '../services/NotificationService.js'
import { StepLinks } from '../models/StepLinks.js';
import { navigationService } from '../services/NavigationService.js';

/** One small section of a topic road: a single lecture, then the questions that go with it. */
export class SectionPage extends BasePage {
  routePattern = '/topics/:track/:slug/:part';

  async load() {
    const { track: id, part } = navigationService.params(this.routePattern);
    const tracks = await api.path.roadTracks();
    const track = tracks.find((candidate) => candidate.id === id);
    const index = track ? track.sections.findIndex((section) => section.key === decodeURIComponent(part)) : -1;
    this.setState({ track, index });
  }

  toggleLesson = async (item) => {
    await this.perform(async () => {
      await api.lessons.set(item.lessonKey, !item.done);
      await this.load();
    });
  };

  /** The Next button after a lecture: make sure this one is ticked (which unlocks the next section), then open the next section. */
  goNext = async (item, track, next) => {
    try {
      if (!item.done) await api.lessons.set(item.lessonKey, true);
      navigationService.navigate(`/topics/${track.id}/${next.stepSlug}/${encodeURIComponent(next.key)}`);
    } catch (error) {
      notifications.error(error.message);
    }
  };

  markStep = async (section) => {
    await this.perform(async () => {
      await api.path.setStepDone(section.stepSlug, true);
      await this.load();
    });
  };

  renderContent() {
    const { track, index } = this.state;
    if (!track || index < 0) {
      return (
        <Card title="Section not found">
          <Link className="btn" to="/dsa">DSA Topics</Link>
        </Card>
      );
    }
    const section = track.sections[index];
    if (index > track.sections.findIndex((candidate) => !candidate.done) && !section.done) {
      return (
        <Card title="Locked">
          <p>Finish the sections before this one to unlock it.</p>
          <Link className="btn btn-primary" to={StepLinks.back(track)}>Back to the road</Link>
        </Card>
      );
    }
    const back = StepLinks.back(track);
    const next = track.sections[index + 1];
    const item = section.lessonKey ? { lessonKey: section.lessonKey, title: section.title, focus: section.focus, kind: section.kind, done: this.lessonDone(section) } : null;

    const quiz = item && item.kind === 'pdf' ? PdfQuestions.for(section.title) : null;
    const solutions = item && item.kind === 'pdf' ? PdfQuestions.forSolutions(section.title) : null;

    return (
      <>
        <PageHeader
          title={section.title}
          backTo={back}
          subtitle={
            <span className="chip-row">
              <Badge tone="info">{track.title}</Badge>
              <Badge>Section {index + 1} of {track.sections.length}</Badge>
              {section.done && <Badge tone="success">Completed</Badge>}
            </span>
          }
          actions={
            <>
              {this.renderBookmark(track, section)}
              <Link className="btn" to={back}>Back to the road</Link>
            </>
          }
        />
        {this.renderNotice()}
        <p className="muted">{quiz ? 'Open the PDF, or solve its questions right here by writing the code.' : solutions ? 'Open the PDF, or read the worked solutions right here.' : section.focus}</p>

        {item && (
          <Card>
            <WatchList items={[item]} onToggleDone={this.toggleLesson} onNext={next ? () => this.goNext(item, track, next) : undefined} nextLabel={next ? `Next: ${next.title}` : undefined} />
          </Card>
        )}

        {quiz && (
          <PdfCoding key={section.key} slugs={quiz} onFinished={() => !item.done && this.toggleLesson(item)} />
        )}

        {solutions && <PdfSolutions key={section.key} slugs={solutions} />}

        {section.type === 'question' && (
          <Card title="Your question" subtitle="Write the code, run it, then submit. It ticks itself off when it passes.">
            <ChallengeList challenges={section.challenges} stepSlug={section.stepSlug} />
          </Card>
        )}

        {section.type === 'step' && (
          <Card>
            <p>{section.focus}</p>
          </Card>
        )}

        <div className="row-between step-footer">
          <span />
          {section.type === 'step' && !section.done && (
            <button type="button" className="btn" onClick={() => this.markStep(section)}>Mark section complete</button>
          )}
          <Link className="btn btn-primary" to={back}>{section.done && next ? 'Continue on the road' : 'Back to the road'}</Link>
        </div>
      </>
    );
  }

  componentDidMount() {
    super.componentDidMount?.();
    this.unsubscribeBookmarks = bookmarkService.subscribe(() => this.forceUpdate());
  }

  componentWillUnmount() {
    super.componentWillUnmount?.();
    this.unsubscribeBookmarks?.();
  }

  toggleBookmark = async (track, section) => {
    try {
      const saved = await bookmarkService.toggle({
        trackId: track.id,
        stepSlug: section.stepSlug,
        sectionKey: section.key,
        title: section.title,
        trackTitle: track.title,
        kind: section.kind,
      });
      notifications.success(saved ? 'Bookmarked. Find it in the sidebar.' : 'Bookmark removed.');
    } catch (error) {
      notifications.error(error.message);
    }
  };

  renderBookmark(track, section) {
    const on = bookmarkService.has(track.id, section.key);
    return (
      <button type="button" className={`btn bookmark-btn ${on ? 'is-on' : ''}`} onClick={() => this.toggleBookmark(track, section)} aria-pressed={on} title={on ? 'Remove this bookmark' : 'Save this section for later'}>
        <AppIcon name={on ? 'bookmarked' : 'bookmark'} /> {on ? 'Bookmarked' : 'Bookmark'}
      </button>
    );
  }

  /** The lecture tick is not in the overview directly, so it is read from the loaded section state. */
  lessonDone(section) {
    return Boolean(section.lessonDone);
  }
}
