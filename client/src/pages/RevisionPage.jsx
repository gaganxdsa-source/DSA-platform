import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { StudyOrder, Courses } from '../models/StudyOrder.js';
import { RevisionRows } from '../models/RevisionRows.js';
import { VideoRow } from '../components/revision/VideoRow.jsx';
import { ResumeStore } from '../models/ResumeStore.js';
import { VideoModal } from '../components/revision/VideoModal.jsx';

/** Revision: a course's lecture videos in a sliding row. `scope` is 'dsa' (default) or 'sysdesign'. */
export class RevisionPage extends BasePage {
  state = { ...this.state, search: '' };

  async load() {
    const tracks = await api.path.roadTracks();
    // The video that was open when the student left this tab is opened again.
    const savedKey = ResumeStore.revision(this.props.scope || 'dsa');
    const playing = savedKey ? Courses.of(this.props.scope || 'dsa', tracks).flatMap((track) => track.sections).find((section) => section.key === savedKey) || null : null;
    this.setState({ tracks, playing, autoPlay: false });
  }

  play = (section, auto = false) => {
    ResumeStore.setRevision(this.props.scope || 'dsa', section.key);
    this.setState({ playing: section, autoPlay: auto });
  };

  /** The video after this one in its row. */
  nextVideo(section) {
    for (const { videos } of this.state.tracks.flatMap((track) => RevisionRows.of(track))) {
      const at = videos.findIndex((candidate) => candidate.key === section.key);
      if (at >= 0) return videos[at + 1] || null;
    }
    return null;
  }

  close = () => {
    ResumeStore.setRevision(this.props.scope || 'dsa', null);
    this.setState({ playing: null });
  };

  renderContent() {
    const { playing, search } = this.state;
    const scope = this.props.scope || 'dsa';
    const tracks = Courses.of(scope, this.state.tracks);
    const matcher = new SearchMatcher(search);
    let extra = 0; // rows of sections inside a track push the numbers after them up by one
    const rows = StudyOrder.phases(tracks).flatMap((phase) => {
      const items = phase.tracks
        .flatMap(({ track, number }) => {
          const all = RevisionRows.of(track);
          const first = number + extra;
          extra += Math.max(0, all.length - 1);
          return all.map((row, i) => {
            const videos = row.videos.filter((section) => matcher.matches(section.title, section.focus, row.title, track.title));
            return videos.length ? <VideoRow key={row.id} track={row} number={first + i} videos={videos} onPlay={this.play} /> : null;
          });
        })
        .filter(Boolean);
      return items.length ? [<h2 key={phase.name} className="dsa-phase-title rv-phase">{phase.name}</h2>, ...items] : [];
    });
    return (
      <>
        <PageHeader
          title={scope === 'onjob' ? 'On the Job revision' : scope === 'aws' ? 'AWS revision' : scope === 'aiwork' ? 'AI at Work revision' : scope === 'sql' ? 'DBMS & SQL revision' : scope === 'linux' ? 'Linux revision' : scope === 'fullstack' ? 'Full Stack revision' : scope === 'sysdesign' ? 'System Design revision' : 'DSA revision'}
          subtitle={scope === 'onjob' ? 'Every On the Job lesson. Slide through the videos and play any of them.' : scope === 'aws' ? 'Every AWS lesson. Slide through the videos and play any of them.' : scope === 'aiwork' ? 'Every AI at Work lesson. Slide through the videos and play any of them.' : scope === 'sql' ? 'Every DBMS & SQL lesson. Slide through the videos and play any of them.' : scope === 'linux' ? 'Every Linux lesson. Slide through the videos and play any of them.' : scope === 'fullstack' ? 'Every Full Stack lesson. Slide through the videos and play any of them.' : scope === 'sysdesign' ? 'Every System Design lecture. Slide through the videos and play any of them.' : "Topics are in study order, top to bottom. Slide through a topic's videos and play any of them."}
        />
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search videos by name or topic" />
        {rows.length ? rows : <p className="muted no-match">No video matches "{this.state.search}".</p>}
        {playing && <VideoModal section={playing} autoPlay={this.state.autoPlay} next={this.nextVideo(playing)} onPlayNext={this.play} onClose={this.close} />}
      </>
    );
  }
}
