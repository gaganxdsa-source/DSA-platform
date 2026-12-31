import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { StudyOrder, Courses } from '../models/StudyOrder.js';
import { AppIcon } from '../components/common/AppIcon.jsx';

/** Every DSA topic in one place. Pick one to start (or carry on with) its course. */
export class DsaTopicsPage extends BasePage {
  state = { ...this.state, search: '' };

  async load() {
    this.setState({ tracks: await api.path.roadTracks() });
  }

  renderTrack({ track, number }) {
    const total = track.sections.length;
    const done = track.sections.filter((section) => section.done).length;
    const started = done > 0;
    const finished = done === total;
    return (
      <article key={track.id} className={`dsa-card dsa-${track.colour}`}>
        <div className="dsa-top">
          <span className="dsa-icon"><AppIcon topic={track.id} /></span>
          <div>
            <h2>{number}. {track.title}</h2>
            <p className="muted">{track.tagline}</p>
          </div>
        </div>
        <ProgressBar value={done} max={total} tone="success" label={`${done} of ${total} sections`} />
        <Link className="btn btn-primary" to={`/topics/${track.id}`}>
          {finished ? 'Revisit the road' : started ? 'Continue' : 'Start course'}
        </Link>
      </article>
    );
  }

  renderContent() {
    const matcher = new SearchMatcher(this.state.search);
    const shown = Courses.dsa(this.state.tracks).filter((track) => matcher.matches(track.title, track.tagline, track.sections.map((section) => section.title).join(' ')));
    return (
      <>
        <PageHeader title="DSA Topics" subtitle="Study the topics in this order, top to bottom. Each one is a road trip, one small section at a time." />
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search topics, or a lecture inside them" />
        {shown.length ? StudyOrder.phases(shown).map((phase) => (
          <section key={phase.name} className="dsa-phase">
            <h2 className="dsa-phase-title">{phase.name}</h2>
            {phase.hint && <p className="muted">{phase.hint}</p>}
            <div className="dsa-grid">{phase.tracks.map((entry) => this.renderTrack(entry))}</div>
          </section>
        )) : <p className="muted no-match">No topic matches "{this.state.search}".</p>}
      </>
    );
  }
}
