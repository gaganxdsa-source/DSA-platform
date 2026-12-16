import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { Badge } from '../common/Badge.jsx';
import { CodePlayground } from '../code/CodePlayground.jsx';
import { ProblemStatement } from '../problems/ProblemStatement.jsx';

/** The in-test view: problem tabs, statement and the "I solved it" toggle. */
export class MockRunner extends Component {
  state = { active: 0, fullscreen: false };

  toggleFullscreen = () => this.setState({ fullscreen: !this.state.fullscreen });

  onKey = (event) => {
    if (event.key === 'Escape' && this.state.fullscreen) this.setState({ fullscreen: false });
  };

  componentDidMount() {
    window.addEventListener('keydown', this.onKey);
  }

  componentWillUnmount() {
    window.removeEventListener('keydown', this.onKey);
  }

  render() {
    const { problems, solved, catalog, onToggleSolved } = this.props;
    const problem = problems[this.state.active];
    const isSolved = problem.slug in solved;

    return (
      <>
        <div className="tabs" role="tablist">
          {problems.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={index === this.state.active}
              className={`tab ${index === this.state.active ? 'tab-active' : ''}`}
              onClick={() => this.setState({ active: index })}
            >
              Q{index + 1}: {item.difficulty} ({item.maxMarks}) {item.slug in solved ? '✓' : ''}
            </button>
          ))}
        </div>
        <div className={`mock-split ${this.state.fullscreen ? 'mock-full' : ''}`}>
        <Card
          title={problem.title}
          actions={
            <>
              <Badge tone="info">{problem.maxMarks} marks</Badge>
              <button type="button" className={`btn btn-small ${isSolved ? 'btn-success' : ''}`} onClick={() => onToggleSolved(problem.slug)}>
                {isSolved ? `Solved at ${solved[problem.slug]} min (undo)` : 'Mark as solved'}
              </button>
            </>
          }
        >
          <ProblemStatement problem={problem} topicTitle={catalog.titleOf(problem.topic)} />
        </Card>
        <div className="mock-ide">
          <CodePlayground key={problem.slug} problem={problem} fullscreen={this.state.fullscreen} onToggleFullscreen={this.toggleFullscreen} />
        </div>
        </div>
      </>
    );
  }
}
