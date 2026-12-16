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
    const { section, onClose } = this.props;
    return (
      <div className="rv-overlay" onClick={onClose} role="dialog" aria-modal="true">
        <div className="rv-modal" onClick={(event) => event.stopPropagation()}>
          <div className="rv-modal-head">
            <strong>{section.title}</strong>
            <button type="button" className="btn btn-small" onClick={onClose}>Close</button>
          </div>
          <LessonPlayer lessonKey={section.lessonKey} title={section.title} onFinished={() => {}} />
        </div>
      </div>
    );
  }
}
