import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { SearchBar } from '../components/common/SearchBar.jsx';
import { SearchMatcher } from '../models/SearchMatcher.js';
import { StudyOrder } from '../models/StudyOrder.js';
import { VideoRow } from '../components/revision/VideoRow.jsx';
import { VideoModal } from '../components/revision/VideoModal.jsx';

/** Revision: every topic's lecture videos in a sliding row. */
export class RevisionPage extends BasePage {
  state = { ...this.state, search: '' };

  async load() {
    this.setState({ tracks: await api.path.roadTracks(), playing: null });
  }

  play = (section) => this.setState({ playing: section });

  close = () => this.setState({ playing: null });

  renderContent() {
    const { tracks, playing, search } = this.state;
    const matcher = new SearchMatcher(search);
    const rows = StudyOrder.phases(tracks).flatMap((phase) => {
      const items = phase.tracks
        .map(({ track, number }) => {
          const videos = track.sections.filter((section) => section.type === 'video' && section.kind !== 'pdf' && matcher.matches(section.title, section.focus, track.title));
          return videos.length ? <VideoRow key={track.id} track={track} number={number} videos={videos} onPlay={this.play} /> : null;
        })
        .filter(Boolean);
      return items.length ? [<h2 key={phase.name} className="dsa-phase-title rv-phase">{phase.name}</h2>, ...items] : [];
    });
    return (
      <>
        <PageHeader title="Revision" subtitle="Topics are in study order, top to bottom. Slide through a topic's videos and play any of them." />
        <SearchBar value={this.state.search} onChange={(search) => this.setState({ search })} placeholder="Search videos by name or topic" />
        {rows.length ? rows : <p className="muted no-match">No video matches "{this.state.search}".</p>}
        {playing && <VideoModal section={playing} onClose={this.close} />}
      </>
    );
  }
}
