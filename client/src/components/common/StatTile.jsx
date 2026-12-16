import { Component } from 'react';

export class StatTile extends Component {
  render() {
    const { label, value, hint, tone = 'neutral' } = this.props;
    return (
      <div className={`stat-tile stat-${tone}`}>
        <span className="stat-label">{label}</span>
        <strong className="stat-value">{value}</strong>
        {hint && <span className="stat-hint">{hint}</span>}
      </div>
    );
  }
}
