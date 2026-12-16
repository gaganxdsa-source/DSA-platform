import { Component } from 'react';
import { Card } from '../common/Card.jsx';
import { AppIcon } from '../common/AppIcon.jsx';

/** Status buttons plus a private notes box for one problem. */
export class ProgressControls extends Component {
  state = { notes: this.props.problem.notes || '', saved: false };

  componentDidUpdate(previous) {
    if (previous.problem.slug !== this.props.problem.slug) {
      this.setState({ notes: this.props.problem.notes || '', saved: false });
    }
  }

  saveNotes = async () => {
    await this.props.onSave({ notes: this.state.notes });
    this.setState({ saved: true });
  };

  render() {
    const { problem, onSave } = this.props;
    const statuses = [
      { value: 'todo', label: 'To do' },
      { value: 'in-progress', label: 'In progress' },
      { value: 'done', label: 'Solved' },
    ];

    return (
      <Card title={<><AppIcon name="trophy" /> Your progress</>}>
        <div className="segmented" role="group" aria-label="Status">
          {statuses.map((status) => (
            <button
              key={status.value}
              type="button"
              className={`segment seg-${status.value} ${problem.status === status.value ? 'segment-active' : ''}`}
              onClick={() => onSave({ status: status.value })}
            >
              {status.label}
            </button>
          ))}
        </div>
        <label className="field">
          Notes: what tripped you up?
          <textarea
            rows={4}
            value={this.state.notes}
            placeholder="Pattern used, mistake made, edge case to remember..."
            onChange={(event) => this.setState({ notes: event.target.value, saved: false })}
          />
        </label>
        <button type="button" className="btn btn-small" onClick={this.saveNotes}>
          {this.state.saved ? 'Saved' : 'Save notes'}
        </button>
      </Card>
    );
  }
}
