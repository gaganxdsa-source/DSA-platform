import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';

/** Hidden by default so the student attempts the problem first. */
export class SolutionPanel extends Component {
  state = { revealed: Boolean(this.props.startOpen), lang: this.props.problem.solutions.java ? 'java' : 'python' };

  componentDidUpdate(previous) {
    if (previous.problem.slug !== this.props.problem.slug) {
      this.setState({ revealed: Boolean(this.props.startOpen), lang: this.props.problem.solutions.java ? 'java' : 'python' });
    }
  }

  render() {
    const { problem } = this.props;
    const { revealed, lang } = this.state;

    if (!revealed) {
      return (
        <Card title="Approach and solution">
          <p className="muted">Try the problem first. Open this when you are stuck or want to compare.</p>
          <button type="button" className="btn" onClick={() => this.setState({ revealed: true })}>
            Reveal approach and solution
          </button>
        </Card>
      );
    }

    return (
      <Card title="Approach and solution">
        <p>{problem.approach}</p>
        <p className="complexity">
          <strong>Time:</strong> {problem.timeComplexity} &nbsp; <strong>Space:</strong> {problem.spaceComplexity}
        </p>
        <div className="tabs" role="tablist">
          {['java', 'python'].filter((option) => problem.solutions[option]).map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={lang === option}
              className={`tab ${lang === option ? 'tab-active' : ''}`}
              onClick={() => this.setState({ lang: option })}
            >
              {option === 'java' ? 'Java' : 'Python'}
            </button>
          ))}
        </div>
        <CodeBlock code={problem.solutions[lang]} lang={lang} />
      </Card>
    );
  }
}
