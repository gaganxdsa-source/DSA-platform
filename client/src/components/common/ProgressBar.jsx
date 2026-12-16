import { Component } from 'react';

export class ProgressBar extends Component {
  render() {
    const { value, max, tone = 'primary', label } = this.props;
    const percent = max ? Math.min(100, Math.round((value / max) * 100)) : 0;
    return (
      <div className="progress-wrap">
        {label && (
          <div className="progress-label">
            <span>{label}</span>
            <span>
              {value}/{max}
            </span>
          </div>
        )}
        <div className="progress" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div className={`progress-bar progress-${tone}`} style={{ width: `${percent}%` }} />
        </div>
      </div>
    );
  }
}
