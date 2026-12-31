import { Component } from 'react';
import { LessonPlayer } from '../video/LessonPlayer.jsx';

/** A lecture playing on top of the revision page. */
export class VideoModal extends Component {
  componentDidMount() {
    window.addEventListener('keydown', this.onKey);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.onKey);
  }

  onKey = (event) => {
    if (event.key === 'Escape') this.props.onClose();
  };

  render() {
    const { section, next, onPlayNext, onClose } = this.props;
    return (
      <div className="rv-overlay" onClick={onClose} role="dialog" aria-modal="true">
        <div className="rv-modal" onClick={(event) => event.stopPropagation()}>
          <div className="rv-modal-head">
            <strong>{section.title}</strong>
            <button type="button" className="btn btn-small" onClick={onClose}>Close</button>
          </div>
          <LessonPlayer
            key={section.lessonKey}
            lessonKey={section.lessonKey}
            title={section.title}
            autoPlay={Boolean(this.props.autoPlay)}
            onFinished={() => {}}
            onNext={next ? () => onPlayNext(next, true) : undefined}
            nextLabel={next ? `Next: ${next.title}` : undefined}
          />
        </div>
      </div>
    );
  }
}
