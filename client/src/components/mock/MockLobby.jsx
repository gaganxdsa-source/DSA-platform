import { Component } from 'react';
import { Dropdown } from '../common/Dropdown.jsx';
import { Card } from '../common/Card.jsx';
import { EmptyState } from '../common/EmptyState.jsx';
import { Formatter } from '../../models/Formatter.js';

export class MockLobby extends Component {
  render() {
    const { history, durationMin, onDurationChange, onStart, starting } = this.props;
    const finished = history.filter((mock) => mock.status === 'finished');
    return (
      <>
        <Card title="How the mock works">
          <ul className="bullets">
            <li>You get 3 random problems: 1 easy (20 marks), 1 medium (30) and 1 hard (50), like the reported real pattern.</li>
            <li>Unsolved problems are preferred, so you do not see ones you already solved.</li>
            <li>No hints or solutions during the test. Write code in your own editor or on paper, then mark each problem solved when it passes your own tests.</li>
            <li>Refreshing the page will not lose your session. Time keeps running.</li>
          </ul>
          <div className="filters">
            <label>
              Duration
              <Dropdown
                ariaLabel="Duration"
                value={durationMin}
                onChange={onDurationChange}
                options={[
                  { value: 180, label: '180 minutes (real test)' },
                  { value: 120, label: '120 minutes' },
                  { value: 90, label: '90 minutes' },
                  { value: 60, label: '60 minutes' },
                  { value: 45, label: '45 minutes (quick)' },
                ]}
              />
            </label>
          </div>
          <button type="button" className="btn btn-primary" onClick={onStart} disabled={starting}>
            {starting ? 'Preparing...' : 'Start mock test'}
          </button>
        </Card>
        <Card title="Previous mocks">
          {finished.length === 0 ? (
            <EmptyState title="No mocks yet" />
          ) : (
            <ul className="plain-list">
              {finished.map((mock) => (
                <li key={mock._id} className="row-between">
                  <span>
                    {Formatter.dateTime(mock.createdAt)} ({mock.durationMin} min)
                  </span>
                  <span>
                    {mock.problems.map((problem) => `${problem.solved ? '✓' : '✗'} ${problem.difficulty}`).join('  ')} &nbsp;
                    <strong>
                      {mock.score}/{mock.maxScore}
                    </strong>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </>
    );
  }
}
