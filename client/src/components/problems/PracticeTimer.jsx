import { Component } from 'react';
import { Stopwatch } from '../../models/Stopwatch.js';
import { Formatter } from '../../models/Formatter.js';
import { AppIcon } from '../common/AppIcon.jsx';

/** Stopwatch to practise solving within a time budget. */
export class PracticeTimer extends Component {
  stopwatch = new Stopwatch();

  state = { tick: 0 };

  componentDidMount() {
    this.interval = setInterval(() => this.setState({ tick: Date.now() }), 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  componentDidUpdate(previous) {
    if (previous.resetKey !== this.props.resetKey) {
      this.stopwatch.reset();
      this.forceUpdate();
    }
  }

  toggle = () => {
    if (this.stopwatch.running) this.stopwatch.stop();
    else this.stopwatch.start();
    this.forceUpdate();
  };

  reset = () => {
    this.stopwatch.reset();
    this.forceUpdate();
  };

  render() {
    const running = this.stopwatch.running;
    if (this.props.compact) {
      return (
        <div className="timer-compact" title="Practice timer">
          <AppIcon name="timer" />
          <span className={`timer-mini ${running ? 'timer-running' : ''}`}>{Formatter.clock(this.stopwatch.elapsedSeconds)}</span>
          <button type="button" className="btn btn-small" onClick={this.toggle} aria-label={running ? 'Pause timer' : 'Start timer'}>
            <AppIcon name={running ? 'pause' : 'play'} />
          </button>
          <button type="button" className="btn btn-small" onClick={this.reset} aria-label="Reset timer">
            <AppIcon name="reset" />
          </button>
        </div>
      );
    }
    return (
      <div className="timer">
        <span className={`timer-value ${running ? 'timer-running' : ''}`}>{Formatter.clock(this.stopwatch.elapsedSeconds)}</span>
        <div className="timer-buttons">
          <button type="button" className={`btn btn-small ${running ? '' : 'btn-primary'}`} onClick={this.toggle}>
            <AppIcon name={running ? 'pause' : 'play'} /> {running ? 'Pause' : 'Start'}
          </button>
          <button type="button" className="btn btn-small" onClick={this.reset}>
            <AppIcon name="reset" /> Reset
          </button>
        </div>
      </div>
    );
  }
}
