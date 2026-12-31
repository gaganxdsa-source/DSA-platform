import { Component, createRef } from 'react';
import { api } from '../../api/index.js';
import { VideoParts } from '../../models/VideoParts.js';
import { Formatter } from '../../models/Formatter.js';
import { Loader } from '../common/Loader.jsx';
import { AppIcon } from '../common/AppIcon.jsx';
import { notifications } from '../../services/NotificationService.js';
import { ResumeStore } from '../../models/ResumeStore.js';
import { WatchedLine } from './WatchedLine.jsx';
import { YouTubePlayer } from './YouTubePlayer.jsx';

const SPEEDS = [1, 1.25, 1.5, 2];

/**
 * Plays one lecture from the student's own course folder. Long videos are shown as short parts
 * with a "next part" pause, so a 40 minute lecture becomes five small steps.
 */
export class LessonPlayer extends Component {
  video = createRef();

  stage = createRef();

  /** Where this lecture was left (seconds and whether it was playing), read once when the player opens. */
  resume = ResumeStore.video(this.props.lessonKey);

  lastSaved = 0;

  state = { status: 'preparing', error: null, parts: null, activePart: 0, partDone: false, speed: 1, ended: false, fullscreen: false, time: 0, duration: 0, paused: true, muted: false, volume: 1, barVisible: true, speedMenu: false, youtube: null };

  hideTimer = null;

  /** The furthest point reached before this visit (0 to 1): the line under the video starts there. */
  earlier = ResumeStore.progress(this.props.lessonKey);

  async componentDidMount() {
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    try {
      const media = await api.media.prepare(this.props.lessonKey);
      this.setState({ status: 'ready', youtube: media?.youtube || null });
    } catch (error) {
      this.setState({ status: 'error', error: error.message });
    }
  }

  componentWillUnmount() {
    document.removeEventListener('fullscreenchange', this.onFullscreenChange);
    clearTimeout(this.hideTimer);
    // Leaving the page (another sidebar tab, a refresh): keep the spot and whether it was playing.
    this.saveSpot(true);
  }

  /** Remembers the current second. Called often, but only writes when it moved a little (or when forced). */
  saveSpot(force = false) {
    const element = this.video.current;
    if (!element || !element.duration || this.state.ended) return;
    if (!force && Math.abs(element.currentTime - this.lastSaved) < 2) return;
    this.lastSaved = element.currentTime;
    ResumeStore.saveVideo(this.props.lessonKey, element.currentTime, !element.paused);
    ResumeStore.saveProgress(this.props.lessonKey, element.currentTime / element.duration);
  }

  onFullscreenChange = () => this.setState({ fullscreen: document.fullscreenElement === this.stage.current });

  /** Fullscreen is done on the whole stage, which has its own control bar, so the Next button is on top of the film. */
  toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else this.stage.current?.requestFullscreen?.();
  };

  togglePlay = () => {
    const video = this.video.current;
    if (!video) return;
    if (video.paused || video.ended) video.play().catch(() => {});
    else video.pause();
  };

  seekTo = (seconds) => {
    const video = this.video.current;
    if (!video || !video.duration) return;
    video.currentTime = Math.min(Math.max(0, seconds), video.duration);
    this.setState({ time: video.currentTime });
  };

  onSeekInput = (event) => this.seekTo(Number(event.target.value));

  toggleMute = () => {
    const video = this.video.current;
    video.muted = !video.muted;
    this.setState({ muted: video.muted });
  };

  onVolumeInput = (event) => {
    const video = this.video.current;
    video.volume = Number(event.target.value);
    video.muted = video.volume === 0;
    this.setState({ volume: video.volume, muted: video.muted });
  };

  /** The control bar shows on any mouse move and hides again after a moment while the video plays. */
  showBar = () => {
    clearTimeout(this.hideTimer);
    if (!this.state.barVisible) this.setState({ barVisible: true });
    this.hideTimer = setTimeout(() => {
      if (this.video.current && !this.video.current.paused) this.setState({ barVisible: false });
    }, 2800);
  };

  onKey = (event) => {
    if (event.target.tagName === 'INPUT' && event.target.type === 'range') return;
    const video = this.video.current;
    const keys = {
      ' ': () => this.togglePlay(),
      k: () => this.togglePlay(),
      f: () => this.toggleFullscreen(),
      m: () => this.toggleMute(),
      ArrowRight: () => this.seekTo(video.currentTime + 5),
      ArrowLeft: () => this.seekTo(video.currentTime - 5),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
    this.showBar();
  };

  onEnded = () => {
    ResumeStore.saveProgress(this.props.lessonKey, 1);
    ResumeStore.clearVideo(this.props.lessonKey);
    this.setState({ ended: true });
    this.props.onFinished?.();
  };

  goNext = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    this.props.onNext?.();
  };

  onLoaded = () => {
    const element = this.video.current;
    const parts = new VideoParts(element.duration);
    const saved = this.resume;
    let activePart = 0;
    if (saved && saved.t > 3 && saved.t < element.duration - 3) {
      element.currentTime = saved.t;
      this.lastSaved = saved.t;
      if (parts.isSplit) activePart = Math.max(0, parts.parts.findIndex((part) => saved.t >= part.start && saved.t < part.end));
      // It was playing when the student left: carry on playing.
      if (saved.playing) element.play().catch(() => {});
    }
    this.setState({ parts, activePart, duration: element.duration });
  };

  onTime = () => {
    const { parts, activePart } = this.state;
    const element = this.video.current;
    this.saveSpot();
    if (element) this.setState({ time: element.currentTime });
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
    this.setState({ speed, speedMenu: false });
  };

  toggleSpeedMenu = () => this.setState((state) => ({ speedMenu: !state.speedMenu }));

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
    const { lessonKey, title, onNext, nextLabel, autoPlay } = this.props;
    const { status, error, speed, ended, fullscreen, time, duration, paused, muted, volume, barVisible, speedMenu } = this.state;
    const left = duration - time;
    // Like Netflix: the Next button shows for the last 15 seconds and stays after the end.
    const showNext = Boolean(onNext) && (ended || (duration > 30 && left <= 15 && left > 0));

    if (status === 'preparing') return <Loader label="Getting the video ready. The first time can take up to a minute for the DP zips..." />;
    if (status === 'error') {
      return (
        <div className="banner banner-error" role="alert">
          <span>{error}</span>
        </div>
      );
    }

    if (this.state.youtube) {
      return <YouTubePlayer videoId={this.state.youtube} lessonKey={lessonKey} title={title} onNext={onNext} nextLabel={nextLabel} autoPlay={autoPlay} onFinished={this.props.onFinished} />;
    }

    return (
      <div className="player">
        <div
          className={`player-stage ${fullscreen ? 'is-fullscreen' : ''} ${barVisible || paused ? 'bar-on' : 'bar-off'}`}
          ref={this.stage}
          tabIndex={0}
          onKeyDown={this.onKey}
          onMouseMove={this.showBar}
        >
          <video
            ref={this.video}
            className="player-video"
            src={api.media.url(lessonKey)}
            autoPlay={Boolean(autoPlay)}
            preload="metadata"
            aria-label={title}
            onLoadedMetadata={this.onLoaded}
            onTimeUpdate={this.onTime}
            onPlay={() => {
              if (ended) this.setState({ ended: false });
              this.setState({ paused: false });
              this.showBar();
              this.saveSpot(true);
            }}
            onPause={() => {
              this.setState({ paused: true, barVisible: true });
              this.saveSpot(true);
            }}
            onSeeking={() => ended && this.setState({ ended: false })}
            onEnded={this.onEnded}
            onClick={this.togglePlay}
          />
          {showNext && (
            <button type="button" className="player-next" onClick={this.goNext}>
              {nextLabel || 'Next'} <AppIcon name="next" />
            </button>
          )}
          <div className="player-bar" onClick={(event) => event.stopPropagation()}>
            <input className="player-seek" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(time, duration || 0)} onChange={this.onSeekInput} aria-label="Seek" style={{ '--seek': `${duration ? (time / duration) * 100 : 0}%` }} />
            <div className="player-row">
              <button type="button" className="player-btn" onClick={this.togglePlay} aria-label={paused ? 'Play' : 'Pause'}>
                <AppIcon name={paused ? 'play' : 'pause'} />
              </button>
              <button type="button" className="player-btn" onClick={this.toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                <AppIcon name={muted || volume === 0 ? 'mute' : 'volume'} />
              </button>
              <input className="player-volume" type="range" min="0" max="1" step="0.05" value={muted ? 0 : volume} onChange={this.onVolumeInput} aria-label="Volume" />
              <span className="player-time">{Formatter.clock(time)} / {Formatter.clock(duration)}</span>
              <span className="player-spacer" />
              <span className="player-speed">
                {speedMenu && (
                  <span className="player-speed-menu" role="menu">
                    {SPEEDS.map((value) => (
                      <button key={value} type="button" role="menuitemradio" aria-checked={value === speed} className={value === speed ? 'is-on' : ''} onClick={() => this.setSpeed(value)}>
                        {value}x
                      </button>
                    ))}
                  </span>
                )}
                <button type="button" className="player-btn player-speed-btn" onClick={this.toggleSpeedMenu} aria-label="Playback speed" aria-expanded={speedMenu} title="Playback speed">
                  {speed}x
                </button>
              </span>
              <button type="button" className="player-btn" onClick={this.takeScreenshot} disabled={this.state.saving} aria-label="Screenshot" title="Save this frame to your Screenshots">
                <AppIcon name="camera" />
              </button>
              <button type="button" className="player-btn" onClick={this.toggleFullscreen} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'} title={fullscreen ? 'Exit full screen (f)' : 'Full screen (f)'}>
                <AppIcon name={fullscreen ? 'exitFullscreen' : 'fullscreen'} />
              </button>
            </div>
          </div>
        </div>
        <WatchedLine fraction={Math.max(this.earlier, ended ? 1 : 0, duration ? time / duration : 0)} />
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
