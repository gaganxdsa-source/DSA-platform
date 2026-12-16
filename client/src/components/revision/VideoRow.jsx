import { Component, createRef } from 'react';
import { VideoThumb } from './VideoThumb.jsx';
import { AppIcon } from '../common/AppIcon.jsx';

/** One Netflix-style row: a title and a horizontal strip of video tiles that slides left and right. */
export class VideoRow extends Component {
  strip = createRef();

  slide(direction) {
    const strip = this.strip.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth * 0.85, behavior: 'smooth' });
  }

  renderTile(section, index) {
    const { track, onPlay } = this.props;
    return (
      <button
        key={section.key}
        type="button"
        className={`rv-tile rv-${track.colour}`}
        onClick={() => onPlay(section)}
        title={`Play ${section.title}`}
      >
        <span className="rv-poster">
          <VideoThumb lessonKey={section.lessonKey} />
          <span className="rv-num">{index + 1}</span>
          <span className="rv-play"><AppIcon name="play" /></span>
        </span>
        <span className="rv-name">{section.title}</span>
        <span className="rv-sub">{section.focus}</span>
      </button>
    );
  }

  render() {
    const { track, videos } = this.props;
    return (
      <section className="rv-row">
        <div className="rv-head">
          <h2><AppIcon topic={track.id} />{this.props.number ? `${this.props.number}. ` : ''}{track.title}</h2>
          <span className="muted">{videos.length} {videos.length === 1 ? "video" : "videos"}</span>
        </div>
        <div className="rv-frame">
          <button type="button" className="rv-arrow rv-left" aria-label="Slide left" onClick={() => this.slide(-1)}>‹</button>
          <div className="rv-strip" ref={this.strip}>
            {videos.map((section, index) => this.renderTile(section, index))}
          </div>
          <button type="button" className="rv-arrow rv-right" aria-label="Slide right" onClick={() => this.slide(1)}>›</button>
        </div>
      </section>
    );
  }
}
