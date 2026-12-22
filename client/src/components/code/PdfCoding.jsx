import { Component } from 'react';
import { api } from '../../api/index.js';
import { Card } from '../common/Card.jsx';
import { Badge } from '../common/Badge.jsx';
import { AppIcon } from '../common/AppIcon.jsx';
import { RichText } from '../common/RichText.jsx';
import { ProblemStatement } from '../problems/ProblemStatement.jsx';
import { HintsPanel } from '../problems/HintsPanel.jsx';
import { CodePlayground } from './CodePlayground.jsx';

/** The questions from a PDF as real coding problems: read the statement, write the code, Run it, Submit it. */
export class PdfCoding extends Component {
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

  /** A submission was accepted: refresh that problem's status, and tell the page when every question is solved. */
  solved = async (index) => {
    try {
      const fresh = await api.problems.get(this.props.slugs[index]);
      if (!this.mounted) return;
      const problems = this.state.problems.map((problem, i) => (i === index ? fresh : problem));
      this.setState({ problems }, () => {
        if (problems.every((problem) => problem.status === 'done')) this.props.onFinished?.();
      });
    } catch {
      /* the next visit shows the right status */
    }
  };

  render() {
    const { problems, active, error } = this.state;
    if (error) return <Card title="Questions from this PDF"><div className="banner banner-error">{error}</div></Card>;
    if (!problems) return <Card title="Questions from this PDF"><p className="muted">Loading the questions...</p></Card>;

    const problem = problems[active];
    const doneCount = problems.filter((item) => item.status === 'done').length;

    return (
      <Card
        title="Questions from this PDF"
        subtitle={`Write the code for each question, then Submit. ${doneCount} of ${problems.length} solved.`}
      >
        <div className="pdfq-tabs" role="tablist">
          {problems.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              role="tab"
              aria-selected={index === active}
              className={`pdfq-tab ${index === active ? 'pdfq-tab-on' : ''} ${item.status === 'done' ? 'pdfq-tab-done' : ''}`}
              onClick={() => this.setState({ active: index })}
            >
              {item.status === 'done' ? <AppIcon name="done" /> : null} Question {index + 1}
            </button>
          ))}
        </div>

        <div className="pdfq-body">
          <div className="pdfq-statement">
            <div className="row-between">
              <h3 className="pdfq-title">{problem.title}</h3>
              <Badge tone={Badge.toneForDifficulty(problem.difficulty)}>{problem.difficulty}</Badge>
            </div>
            {problem.simple && <details className="pdfq-simple"><summary>In simple words</summary><RichText text={problem.simple} /></details>}
            <ProblemStatement problem={problem} hideBadges />
            <HintsPanel problem={problem} />
          </div>
          <div className="pdfq-ide">
            <CodePlayground key={problem.slug} problem={problem} onSolved={() => this.solved(active)} />
          </div>
        </div>
      </Card>
    );
  }
}
