import { Component } from 'react';

/** Row of numbered dots: answered / current / unanswered. */
export class QuestionNavigator extends Component {
  render() {
    const { session, onJump } = this.props;
    return (
      <div className="navigator" role="navigation" aria-label="Questions">
        {session.questions.map((question, index) => {
          const answered = session.selectedFor(question) !== null;
          const classes = ['dot', answered ? 'dot-answered' : '', index === session.index ? 'dot-current' : ''];
          return (
            <button key={question.id} type="button" className={classes.join(' ')} onClick={() => onJump(index)} aria-label={`Question ${index + 1}`}>
              {index + 1}
            </button>
          );
        })}
      </div>
    );
  }
}
