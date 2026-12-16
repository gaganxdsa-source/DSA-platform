import { Component } from 'react';
import { Countdown } from '../../models/Countdown.js';

/** Live ticking countdown. variant: "compact" (sidebar) or "hero" (dashboard). */
export class ExamCountdown extends Component {
  state = { now: Date.now() };

  componentDidMount() {
    this.timer = setInterval(() => this.setState({ now: Date.now() }), 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { examDate, variant = 'compact' } = this.props;
    const left = new Countdown(examDate).remaining(this.state.now);
    const pad = (value) => String(value).padStart(2, '0');

    if (left.done) {
      return <div className={`countdown countdown-${variant}`}>Exam time. Best of luck!</div>;
    }

    const parts = [
      { label: 'days', value: left.days },
      { label: 'hours', value: pad(left.hours) },
      { label: 'min', value: pad(left.minutes) },
      { label: 'sec', value: pad(left.seconds) },
    ];

    return (
      <div className={`countdown countdown-${variant}`} aria-label="Time until the exam">
        {parts.map((part) => (
          <div key={part.label} className="countdown-part">
            <strong>{part.value}</strong>
            <span>{part.label}</span>
          </div>
        ))}
      </div>
    );
  }
}
