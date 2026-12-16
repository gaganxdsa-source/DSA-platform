import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { Card } from '../components/common/Card.jsx';
import { RoadTrip } from '../components/roadtrip/RoadTrip.jsx';
import { navigationService } from '../services/NavigationService.js';

/** One DSA topic, drawn as a road trip with one stop per step. Everything (title, score, weather, way back) lives inside the trip. */
export class TrackPage extends BasePage {
  routePattern = '/topics/:track';

  async load() {
    this.setState({ track: await this.fetchTrack() });
  }

  async fetchTrack() {
    const { track: id } = navigationService.params(this.routePattern);
    const tracks = await api.path.roadTracks();
    return tracks.find((candidate) => candidate.id === id) || null;
  }

  renderContent() {
    const { track } = this.state;
    if (!track) {
      return (
        <Card title="Topic not found">
          <Link className="btn" to="/dsa">
            All topics
          </Link>
        </Card>
      );
    }
    return (
      <>
        {this.renderNotice()}
        <RoadTrip key={track.id} track={track} />
      </>
    );
  }
}
