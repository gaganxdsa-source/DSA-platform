import { Component, createRef } from 'react';
import { AppIcon } from '../common/AppIcon.jsx';
import { ResumeStore } from '../../models/ResumeStore.js';

/** Loads YouTube's player script once for the whole app. */
class YouTubeApi {
  static promise = null;

  static load() {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (!YouTubeApi.promise) {
      YouTubeApi.promise = new Promise((resolve, reject) => {
        const previous = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          previous?.();
          resolve(window.YT);
        };
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.onerror = () => {
          YouTubeApi.promise = null;
          reject(new Error('Could not load the YouTube player. Check your internet connection.'));
        };
        document.head.appendChild(script);
      });
    }
    return YouTubeApi.promise;
  }
}

/**
 * Plays a lecture that was uploaded to YouTube, inside the page (no redirect). It keeps what the
 * file player does: resume where you left, the Next button for the last 15 seconds, full screen
 * with the Next button on top. The Screenshot button is not possible here, because the browser
 * does not let a page read the pixels of another site's video.
 */
export class YouTubePlayer extends Component {
  stage = createRef();

  mount = createRef();

  player = null;

  resume = ResumeStore.video(this.props.lessonKey);

  state = { ready: false, error: null, ended: false, time: 0, duration: 0, fullscreen: false };

  async componentDidMount() {
    // React's StrictMode (npm run dev) mounts, unmounts and mounts again: each mount gets its own token,
    // so only the latest one builds the player and an earlier, abandoned one does nothing.
    this.gone = false;
    const mountId = (this.mountId = (this.mountId || 0) + 1);
    document.addEventListener('fullscreenchange', this.onFullscreenChange);
    // Ad blockers and strict privacy modes can block YouTube's script without any error: do not wait forever.
    this.loadTimer = setTimeout(() => {
      if (!this.gone && !this.state.ready && !this.state.error) {
        this.setState({ error: 'The YouTube player did not load. An ad blocker or the browser\'s shield may be blocking youtube.com. You can allow it for this site, or watch the video on YouTube.' });
      }
    }, 15000);
    try {
      const YT = await YouTubeApi.load();
      if (this.gone || mountId !== this.mountId) return;
      const saved = this.resume;
      const start = saved && saved.t > 3 ? Math.floor(saved.t) : 0;
      this.player = new YT.Player(this.mount.current, {
        videoId: this.props.videoId,
        width: '100%',
        height: '100%',
        playerVars: { start, autoplay: this.props.autoPlay || saved?.playing ? 1 : 0, rel: 0, modestbranding: 1, playsinline: 1, fs: 0, origin: window.location.origin },
        events: {
          onReady: () => {
            if (this.gone) return;
            clearTimeout(this.loadTimer);
            this.setState({ ready: true, duration: this.player.getDuration() });
            this.timer = setInterval(this.tick, 1000);
          },
          onStateChange: this.onStateChange,
          onError: this.onError,
        },
      });
    } catch (error) {
      if (!this.gone) this.setState({ error: error.message });
    }
  }

  componentWillUnmount() {
    this.gone = true;
    clearTimeout(this.loadTimer);
    clearInterval(this.timer);
    document.removeEventListener('fullscreenchange', this.onFullscreenChange);
    this.saveSpot();
    try {
      this.player?.destroy();
    } catch {
      // the iframe may already be gone
    }
  }

  playing = () => this.player?.getPlayerState?.() === 1;

  /** Remembers the second and whether it was playing (same record the file player writes). */
  saveSpot() {
    if (!this.player?.getCurrentTime || this.state.ended) return;
    const t = this.player.getCurrentTime();
    if (t > 0) {
      ResumeStore.saveVideo(this.props.lessonKey, t, this.playing());
      const total = this.player.getDuration?.();
      if (total > 0) ResumeStore.saveProgress(this.props.lessonKey, t / total);
    }
  }

  tick = () => {
    if (!this.player?.getCurrentTime) return;
    this.setState({ time: this.player.getCurrentTime(), duration: this.player.getDuration() || this.state.duration });
    if (this.playing()) this.saveSpot();
  };

  onStateChange = (event) => {
    const { PlayerState } = window.YT;
    if (event.data === PlayerState.ENDED) {
      ResumeStore.saveProgress(this.props.lessonKey, 1);
      ResumeStore.clearVideo(this.props.lessonKey);
      this.setState({ ended: true });
      this.props.onFinished?.();
    } else if (this.state.ended) {
      this.setState({ ended: false });
    }
    if (event.data === PlayerState.PAUSED) this.saveSpot();
  };

  onError = (event) => {
    const reasons = {
      2: 'The video link is not valid.',
      5: 'The browser could not play it in the embedded player.',
      100: 'The video was removed or is private.',
      101: 'The owner does not allow playing it inside other sites.',
      150: 'The owner does not allow playing it inside other sites.',
      153: 'YouTube did not get the site address it needs to allow embedding.',
    };
    const why = reasons[event?.data] || 'YouTube could not play this video right now. If it was uploaded in the last few minutes, it may still be processing.';
    this.setState({ error: `${why} (YouTube error ${event?.data ?? 'unknown'})` });
  };

  onFullscreenChange = () => this.setState({ fullscreen: document.fullscreenElement === this.stage.current });

  toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else this.stage.current?.requestFullscreen?.();
  };

  goNext = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    this.props.onNext?.();
  };

  render() {
    const { title, onNext, nextLabel } = this.props;
    const { ready, error, ended, time, duration, fullscreen } = this.state;
    const left = duration - time;
    const showNext = Boolean(onNext) && (ended || (duration > 30 && left <= 15 && left > 0));

    if (error) {
      return (
        <div className="banner banner-error" role="alert">
          <span>{error}</span>
          <a className="btn btn-small btn-primary" href={`https://www.youtube.com/watch?v=${this.props.videoId}`} target="_blank" rel="noreferrer">
            Watch on YouTube
          </a>
        </div>
      );
    }

    return (
      <div className="player">
        <div className={`player-stage yt-stage ${fullscreen ? 'is-fullscreen' : ''}`} ref={this.stage} aria-label={title}>
          <div className="yt-frame">
            <div ref={this.mount} />
          </div>
          {!ready && <span className="yt-loading">Loading the video...</span>}
          {showNext && (
            <button type="button" className="player-next yt-next" onClick={this.goNext}>
              {nextLabel || 'Next'} <AppIcon name="next" />
            </button>
          )}
          <button type="button" className="player-btn yt-fs" onClick={this.toggleFullscreen} aria-label={fullscreen ? 'Exit full screen' : 'Full screen'} title={fullscreen ? 'Exit full screen' : 'Full screen'}>
            <AppIcon name={fullscreen ? 'exitFullscreen' : 'fullscreen'} />
          </button>
        </div>
        <p className="muted yt-note">Streaming from YouTube inside the app. Screenshots are only available for videos played from the course folder.</p>
      </div>
    );
  }
}
