import { Component, createRef } from 'react';
import { api } from '../../api/index.js';
import { VideoParts } from '../../models/VideoParts.js';
import { Formatter } from '../../models/Formatter.js';
import { Loader } from '../common/Loader.jsx';
import { AppIcon } from '../common/AppIcon.jsx';
import { notifications } from '../../services/NotificationService.js';

const SPEEDS = [1, 1.25, 1.5, 2];

/**
 * Plays one lecture from the student's own course folder. Long videos are shown as short parts
 * with a "next part" pause, so a 40 minute lecture becomes five small steps.
 */
export class LessonPlayer extends Component {
  video = createRef();

  state = { status: 'preparing', error: null, parts: null, activePart: 0, partDone: false, speed: 1 };

  async componentDidMount() {
    try {
      await api.media.prepare(this.props.lessonKey);
      this.setState({ status: 'ready' });
    } catch (error) {
      this.setState({ status: 'error', error: error.message });
    }
  }

  onLoaded = () => {
    this.setState({ parts: new VideoParts(this.video.current.duration) });
  };

  onTime = () => {
    const { parts, activePart } = this.state;
    const element = this.video.current;
    if (!parts || !element || !parts.isSplit) return;
    const part = parts.parts[activePart];
    if (element.currentTime >= part.end - 0.3 && activePart < parts.parts.length - 1 && !this.state.partDone) {
      element.pause();
      this.setState({ partDone: true });
    }
  };

  goToPart = (index) => {
    const element = this.video.current;
    element.currentTime = this.state.parts.parts[index].start;
    this.setState({ activePart: index, partDone: false });
    element.play();
  };

  /** Draws the current frame onto a canvas and saves it, with the lecture and the moment, in the Screenshots section. */
  takeScreenshot = async () => {
    const element = this.video.current;
    if (!element || !element.videoWidth || this.state.saving) return;
    this.setState({ saving: true });
    try {
      const scale = Math.min(1, 1280 / element.videoWidth);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(element.videoWidth * scale);
      canvas.height = Math.round(element.videoHeight * scale);
      canvas.getContext('2d').drawImage(element, 0, 0, canvas.width, canvas.height);
      let quality = 0.85;
      let dataUrl = canvas.toDataURL('image/jpeg', quality);
      while (dataUrl.length > 900000 && quality > 0.4) {
        quality -= 0.15;
        dataUrl = canvas.toDataURL('image/jpeg', quality);
      }
      await api.screenshots.add(this.props.lessonKey, element.currentTime, dataUrl);
      notifications.toast(`Screenshot saved at ${Formatter.clock(element.currentTime)}. Find it under Screenshots in the sidebar.`, 'success');
    } catch (error) {
      notifications.toast(error.message || 'Could not save the screenshot', 'error');
    } finally {
      this.setState({ saving: false });
    }
  };

  setSpeed = (speed) => {
    this.video.current.playbackRate = speed;
    this.setState({ speed });
  };

  renderParts() {
    const { parts, activePart, partDone } = this.state;
    if (!parts?.isSplit) return null;
    return (
      <div className="video-parts">
        <p className="muted">This lecture is split into {parts.parts.length} short parts. It pauses at the end of each one.</p>
        <div className="chip-row">
          {parts.parts.map((part, index) => (
            <button key={part.start} type="button" className={`btn btn-small ${index === activePart ? 'btn-primary' : ''}`} onClick={() => this.goToPart(index)}>
              Part {index + 1}: {Formatter.clock(part.start)} to {Formatter.clock(part.end)}
            </button>
          ))}
        </div>
        {partDone && (
          <div className="banner banner-ok">
            <span>Part {activePart + 1} finished. Say the idea out loud in one sentence before moving on.</span>
            <button type="button" className="btn btn-small btn-primary" onClick={() => this.goToPart(activePart + 1)}>
              Play part {activePart + 2}
            </button>
          </div>
        )}
      </div>
    );
  }

  render() {
    const { lessonKey, title, onFinished } = this.props;
    const { status, error, speed } = this.state;

    if (status === 'preparing') return <Loader label="Getting the video ready. The first time can take up to a minute for the DP zips..." />;
    if (status === 'error') {
      return (
        <div className="banner banner-error" role="alert">
          <span>{error}</span>
        </div>
      );
    }

    return (
      <div className="player">
        <video
          ref={this.video}
          className="player-video"
          src={api.media.url(lessonKey)}
          controls
          preload="metadata"
          aria-label={title}
          onLoadedMetadata={this.onLoaded}
          onTimeUpdate={this.onTime}
          onEnded={() => onFinished?.()}
        />
        <div className="chip-row">
          <span className="muted">Speed</span>
          {SPEEDS.map((value) => (
            <button key={value} type="button" className={`btn btn-small ${value === speed ? 'btn-primary' : ''}`} onClick={() => this.setSpeed(value)}>
              {value}x
            </button>
          ))}
          <button type="button" className="btn btn-small screenshot-btn" onClick={this.takeScreenshot} disabled={this.state.saving} title="Save the current frame to your Screenshots">
            <AppIcon name="camera" /> {this.state.saving ? 'Saving...' : 'Screenshot'}
          </button>
        </div>
        {this.renderParts()}
      </div>
    );
  }
}
