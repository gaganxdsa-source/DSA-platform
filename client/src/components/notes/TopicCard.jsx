import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '../common/Badge.jsx';
import { Formatter } from '../../models/Formatter.js';

export class TopicCard extends Component {
  render() {
    const { topic } = this.props;
    const stars = '★'.repeat(topic.priority) + '☆'.repeat(3 - topic.priority);
    return (
      <Link className="topic-card" to={`/notes/${topic.slug}`}>
        <div className="row-between">
          <strong>{topic.title}</strong>
          <span className="stars" title={`Exam weight ${topic.priority} of 3`}>
            {stars}
          </span>
        </div>
        <p className="muted">{topic.summary}</p>
        <div className="chip-row">
          <Badge tone="info">{Formatter.minutes(topic.estMinutes)} read</Badge>
          {topic.problemCount > 0 && <Badge>{topic.problemCount} problems</Badge>}
          {topic.questionCount > 0 && <Badge>{topic.questionCount} MCQs</Badge>}
          {topic.flashcardCount > 0 && <Badge>{topic.flashcardCount} cards</Badge>}
        </div>
      </Link>
    );
  }
}
