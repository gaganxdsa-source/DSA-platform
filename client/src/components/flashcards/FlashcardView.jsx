import { Component } from 'react';
import { Badge } from '../common/Badge.jsx';

/** A flip card. Clicking or pressing Space toggles the answer. */
export class FlashcardView extends Component {
  render() {
    const { card, flipped, topicTitle, onFlip } = this.props;
    return (
      <button type="button" className={`flashcard ${flipped ? 'flashcard-flipped' : ''}`} onClick={onFlip} aria-live="polite">
        <div className="chip-row">
          <Badge tone="info">{topicTitle}</Badge>
          <Badge>Box {card.box}</Badge>
        </div>
        <span className="flashcard-side">{flipped ? 'Answer' : 'Question'}</span>
        <p className="flashcard-text">{flipped ? card.back : card.front}</p>
        {!flipped && <span className="muted">Click or press Space to reveal</span>}
      </button>
    );
  }
}
