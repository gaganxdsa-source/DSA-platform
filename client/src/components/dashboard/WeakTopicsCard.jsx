import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { ProgressBar } from '../common/ProgressBar.jsx';
import { Formatter } from '../../models/Formatter.js';

export class WeakTopicsCard extends Component {
  render() {
    const { topics } = this.props;
    return (
      <Card title="Weak topics" subtitle="MCQ accuracy below 70% (min. 3 answers)">
        {topics.length === 0 ? (
          <EmptyState title="Nothing flagged yet">Take a few quizzes and your weak spots will show up here.</EmptyState>
        ) : (
          <ul className="plain-list">
            {topics.map((topic) => (
              <li key={topic.topic}>
                <div className="row-between">
                  <strong>{topic.title}</strong>
                  <span className="muted">{Formatter.percent(topic.accuracy)}</span>
                </div>
                <ProgressBar value={topic.correct} max={topic.answered} tone="danger" />
                <div className="row-links">
                  <Link to={`/notes/${topic.topic}`}>Re-read notes</Link>
                  <Link to={`/quiz?topics=${topic.topic}`}>Quiz again</Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    );
  }
}
