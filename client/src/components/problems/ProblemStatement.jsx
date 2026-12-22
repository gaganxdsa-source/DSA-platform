import { Component } from 'react';
import { Badge } from '../common/Badge.jsx';

/** Title, statement, examples and constraints. Shared by practice and mock tests. */
export class ProblemStatement extends Component {
  formatExample(example) {
    const lines = [`Input:  ${example.input}`, `Output: ${example.output}`];
    if (example.explanation) lines.push(`Note:   ${example.explanation}`);
    return lines.join('\n');
  }

  render() {
    const { problem, topicTitle } = this.props;
    return (
      <article className="statement">
        {!this.props.hideBadges && (
          <div className="chip-row">
            <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
            {topicTitle && <Badge tone="info">{topicTitle}</Badge>}
          </div>
        )}
        <p className="statement-text">{problem.statement}</p>

        {problem.inputFormat && (
          <div className="io-spec">
            <h3 className="mini-title">Input format</h3>
            <p className="pre-wrap">{problem.inputFormat}</p>
            <h3 className="mini-title">Output format</h3>
            <p className="pre-wrap">{problem.outputFormat}</p>
          </div>
        )}

        {problem.samples?.map((sample, index) => (
          <div key={sample.input} className="example">
            <strong>Sample {index + 1}</strong>
            <div className="io-grid io-grid-2">
              <div>
                <span className="io-label">Sample input</span>
                <pre>{sample.input}</pre>
              </div>
              <div>
                <span className="io-label">Sample output</span>
                <pre>{sample.output}</pre>
              </div>
            </div>
            {sample.explanation && <p className="muted">{sample.explanation}</p>}
          </div>
        ))}

        {problem.examples?.map((example, index) => (
          <div key={example.input} className="example">
            <strong>Example {index + 1}</strong>
            <pre>{this.formatExample(example)}</pre>
          </div>
        ))}

        {problem.constraints?.length > 0 && (
          <>
            <h3 className="mini-title">Constraints</h3>
            <ul className="bullets">
              {problem.constraints.map((constraint) => (
                <li key={constraint}>{constraint}</li>
              ))}
            </ul>
          </>
        )}
      </article>
    );
  }
}
