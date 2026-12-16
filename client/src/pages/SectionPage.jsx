import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { Badge } from '../components/common/Badge.jsx';
import { WatchList } from '../components/path/WatchList.jsx';
import { ChallengeList } from '../components/path/ChallengeList.jsx';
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
          actions={<Link className="btn" to={back}>Back to the road</Link>}
        />
        {this.renderNotice()}
        <p className="muted">{section.focus}</p>

        {item && (
          <Card>
            <WatchList items={[item]} onToggleDone={this.toggleLesson} />
          </Card>
        )}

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

  /** The lecture tick is not in the overview directly, so it is read from the loaded section state. */
  lessonDone(section) {
    return Boolean(section.lessonDone);
  }
}
