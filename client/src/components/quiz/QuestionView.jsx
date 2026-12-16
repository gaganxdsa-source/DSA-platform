import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { Badge } from '../common/Badge.jsx';
import { CodeBlock } from '../common/CodeBlock.jsx';

/** One MCQ. In practice mode, `feedback` colours the options once answered. */
export class QuestionView extends Component {
  optionClass(index) {
    const { selected, feedback } = this.props;
    const classes = ['option'];
    if (selected === index) classes.push('option-selected');
    if (feedback) {
      if (index === feedback.correctIndex) classes.push('option-correct');
      else if (index === selected) classes.push('option-wrong');
    }
    return classes.join(' ');
  }

  render() {
    const { question, number, total, selected, feedback, locked, onSelect, topicTitle } = this.props;
    return (
      <Card
        title={`Question ${number} of ${total}`}
        actions={
          <>
            <Badge tone="info">{topicTitle}</Badge>
            <Badge tone={Badge.toneForDifficulty(question.difficulty)}>{question.difficulty}</Badge>
          </>
        }
      >
        <p className="question-text">{question.text}</p>
        {question.code && <CodeBlock code={question.code} lang="code" />}
        <div className="options" role="radiogroup">
          {question.options.map((option, index) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={selected === index}
              disabled={locked}
              className={this.optionClass(index)}
              onClick={() => onSelect(index)}
            >
              <span className="option-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>
          ))}
        </div>
        {feedback && (
          <div className={`feedback ${feedback.isCorrect ? 'feedback-ok' : 'feedback-bad'}`}>
            <strong>{feedback.isCorrect ? 'Correct.' : `Not quite. The answer is ${String.fromCharCode(65 + feedback.correctIndex)}.`}</strong>
            <p>{feedback.explanation}</p>
          </div>
        )}
      </Card>
    );
  }
}
