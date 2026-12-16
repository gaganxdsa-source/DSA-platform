import { Component } from 'react';

/** tone: neutral | easy | medium | hard | success | warning | info */
export class Badge extends Component {
  static toneForDifficulty(difficulty) {
    return { Easy: 'easy', Medium: 'medium', Hard: 'hard' }[difficulty] || 'neutral';
  }

  render() {
    const { tone = 'neutral', children } = this.props;
    return <span className={`badge badge-${tone}`}>{children}</span>;
  }
}
