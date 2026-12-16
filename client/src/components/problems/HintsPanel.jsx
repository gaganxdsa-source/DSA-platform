import { Component } from 'react';
import { Card } from '../common/Card.jsx';

/** Reveals hints one at a time. */
export class HintsPanel extends Component {
  state = { shown: 0 };

  componentDidUpdate(previous) {
    if (previous.problem.slug !== this.props.problem.slug) this.setState({ shown: 0 });
  }

  render() {
    const { hints } = this.props.problem;
    const { shown } = this.state;
    if (!hints?.length) return null;

    return (
      <Card title="Hints" subtitle="Reveal one at a time">
        <ol className="hint-list">
          {hints.slice(0, shown).map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ol>
        {shown < hints.length ? (
          <button type="button" className="btn btn-small" onClick={() => this.setState({ shown: shown + 1 })}>
            Show hint {shown + 1} of {hints.length}
          </button>
        ) : (
          <p className="muted">That was the last hint.</p>
        )}
      </Card>
    );
  }
}
