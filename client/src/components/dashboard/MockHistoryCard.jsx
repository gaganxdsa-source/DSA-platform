import { Component } from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../common/Card.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { Formatter } from '../../models/Formatter.js';

export class MockHistoryCard extends Component {
  render() {
    const { mocks } = this.props;
    const finished = mocks.filter((mock) => mock.status === 'finished');
    return (
      <Card
        title="Mock coding tests"
        actions={
          <Link className="btn btn-small btn-primary" to="/mock">
            Start a mock
          </Link>
        }
      >
        {finished.length === 0 ? (
          <EmptyState title="No mock taken yet">Try one full 3-problem mock when you want a timed challenge, or a shorter one today.</EmptyState>
        ) : (
          <ul className="plain-list">
            {finished.map((mock) => (
              <li key={mock._id} className="row-between">
                <span>{Formatter.dateTime(mock.createdAt)}</span>
                <strong>
                  {mock.score}/{mock.maxScore} marks
                </strong>
              </li>
            ))}
          </ul>
        )}
      </Card>
    );
  }
}
