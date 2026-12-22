import { Component } from 'react';
import { api } from '../../api/index.js';
import { Card } from '../common/Card.jsx';
import { Badge } from '../common/Badge.jsx';
import { RichText } from '../common/RichText.jsx';
import { SolutionPanel } from '../problems/SolutionPanel.jsx';

/** The worked solutions for the questions of a PDF, shown on the page so the PDF is optional. */
export class PdfSolutions extends Component {
  state = { problems: null, active: 0, error: null };

  mounted = false;

  async componentDidMount() {
    this.mounted = true;
    try {
      const problems = await Promise.all(this.props.slugs.map((slug) => api.problems.get(slug)));
      if (this.mounted) this.setState({ problems });
    } catch (error) {
      if (this.mounted) this.setState({ error: error.message });
    }
  }

  componentWillUnmount() {
    this.mounted = false;
  }

  render() {
    const { problems, active, error } = this.state;
    if (error) return <Card title="Solutions"><div className="banner banner-error">{error}</div></Card>;
    if (!problems) return <Card title="Solutions"><p className="muted">Loading the solutions...</p></Card>;
    const problem = problems[active];

    return (
      <Card title="Solutions" subtitle="Try each question first, then compare. Pick a question to see how it is solved.">
        <div className="pdfq-tabs" role="tablist">
          {problems.map((item, index) => (
            <button key={item.slug} type="button" role="tab" aria-selected={index === active} className={`pdfq-tab ${index === active ? 'pdfq-tab-on' : ''}`} onClick={() => this.setState({ active: index })}>
              Question {index + 1}
            </button>
          ))}
        </div>
        <div className="row-between">
          <h3 className="pdfq-title">{problem.title}</h3>
          <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
        </div>
        <p className="muted pre-wrap">{problem.statement}</p>
        {problem.simple && <details className="pdfq-simple"><summary>In simple words</summary><RichText text={problem.simple} /></details>}
        <SolutionPanel key={problem.slug} problem={problem} startOpen />
      </Card>
    );
  }
}
