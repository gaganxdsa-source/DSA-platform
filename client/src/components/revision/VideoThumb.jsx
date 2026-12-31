import { Component, createRef } from 'react';
import { api } from '../../api/index.js';

/** Hands out loading turns so a page of thumbnails never asks the course drive for everything at once. */
class ThumbQueue {
  static limit = 3;

  static active = 0;

  static waiting = [];

  static request(start) {
    return new Promise((resolve) => {
      const go = () => {
        ThumbQueue.active += 1;
        start().finally(() => {
          ThumbQueue.active -= 1;
          ThumbQueue.waiting.shift()?.();
        });
        resolve();
      };
      if (ThumbQueue.active < ThumbQueue.limit) go();
      else ThumbQueue.waiting.push(go);
    });
  }
}

/** The picture on a video tile: a real frame of the lecture, loaded only once the tile is near the screen. */
export class VideoThumb extends Component {
  box = createRef();

  state = { src: null, poster: null, failed: false };

  componentDidMount() {
    this.gone = false;
    if (!window.IntersectionObserver) return this.load();
    this.observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        this.observer.disconnect();
        this.load();
      }
    }, { rootMargin: '200px' });
    this.observer.observe(this.box.current);
    return undefined;
  }

  componentWillUnmount() {
    this.observer?.disconnect();
    this.gone = true;
  }

  load() {
    const { lessonKey } = this.props;
    ThumbQueue.request(async () => {
      try {
        const media = await api.media.prepare(lessonKey);
        if (this.gone) return;
        if (media?.youtube) this.setState({ poster: `https://i.ytimg.com/vi/${media.youtube}/hqdefault.jpg` });
        else this.setState({ src: `${api.media.url(lessonKey)}#t=3` });
      } catch {
        if (!this.gone) this.setState({ failed: true });
      }
    });
  }

  render() {
    const { src, poster, failed } = this.state;
    return (
      <span className="rv-thumb" ref={this.box}>
        {poster && !failed && <img className="rv-thumb-video" src={poster} alt="" loading="lazy" onError={() => this.setState({ failed: true })} />}
        {src && !failed && (
          <video className="rv-thumb-video" src={src} preload="metadata" muted playsInline tabIndex={-1} onError={() => this.setState({ failed: true })} />
        )}
      </span>
    );
  }
}
