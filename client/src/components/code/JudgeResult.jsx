import { Component } from 'react';

const VERDICT = {
  accepted: { tone: 'ok', title: 'Accepted. All tests passed.' },
  wrong_answer: { tone: 'bad', title: 'Wrong answer' },
  runtime_error: { tone: 'bad', title: 'Runtime error' },
  time_limit: { tone: 'bad', title: 'Time limit exceeded (5 seconds per test)' },
  compile_error: { tone: 'bad', title: 'Compilation failed' },
};

export class JudgeResult extends Component {
  renderFailure(result) {
    return (
      <div className="case-detail">
        <strong>Sample test {result.index} failed</strong>
        <div className="io-grid">
          <div>
            <span className="io-label">Input</span>
            <pre>{result.input}</pre>
          </div>
          <div>
            <span className="io-label">Expected output</span>
            <pre>{result.expected}</pre>
          </div>
          <div>
            <span className="io-label">Your output</span>
            <pre>{result.actual || '(nothing printed)'}</pre>
          </div>
        </div>
        {result.stderr && <pre className="stderr">{result.stderr}</pre>}
      </div>
    );
  }

  render() {
    const { result } = this.props;
    const config = VERDICT[result.verdict] || VERDICT.wrong_answer;
    const failedSample = result.results.find((item) => item.status !== 'passed' && !item.hidden);
    const failedHidden = result.results.find((item) => item.status !== 'passed' && item.hidden);

    return (
      <div className={`verdict verdict-${config.tone}`} role="status">
        <h3>{config.title}</h3>
        {result.verdict === 'compile_error' ? (
          <pre className="stderr">{result.message}</pre>
        ) : (
          <>
            <p>
              {result.passed} of {result.total} tests passed.
            </p>
            <div className="case-pills">
              {result.results.map((item) => (
                <span key={item.index} className={`case-pill ${item.status === 'passed' ? 'case-pass' : 'case-fail'}`}>
                  {item.hidden ? 'Hidden' : 'Sample'} {item.index} {item.status === 'passed' ? '✓' : '✗'}
                </span>
              ))}
            </div>
            {failedSample && this.renderFailure(failedSample)}
            {!failedSample && failedHidden && (
              <p className="muted">
                A hidden test failed ({failedHidden.status.replace('_', ' ')}). Hidden tests are like a real online judge: think about edge cases (smallest and largest input)
                and speed.
              </p>
            )}
            {failedHidden?.stderr && <pre className="stderr">{failedHidden.stderr}</pre>}
          </>
        )}
      </div>
    );
  }
}
