import { Component } from 'react';
import { Dropdown } from '../common/Dropdown.jsx';

export class ProblemFilters extends Component {
  change = (field) => (value) => this.props.onChange({ ...this.props.filters, [field]: value });

  render() {
    const { filters, topics } = this.props;
    return (
      <div className="filters">
        <label>
          Topic
          <Dropdown
            ariaLabel="Topic"
            value={filters.topic}
            onChange={this.change('topic')}
            options={[{ value: '', label: 'All topics' }, ...topics.map((topic) => ({ value: topic.slug, label: topic.title }))]}
          />
        </label>
        <label>
          Difficulty
          <Dropdown
            ariaLabel="Difficulty"
            value={filters.difficulty}
            onChange={this.change('difficulty')}
            options={[{ value: '', label: 'Any' }, { value: 'Easy', label: 'Easy' }, { value: 'Medium', label: 'Medium' }, { value: 'Hard', label: 'Hard' }]}
          />
        </label>
        <label>
          Status
          <Dropdown
            ariaLabel="Status"
            value={filters.status}
            onChange={this.change('status')}
            options={[{ value: '', label: 'Any' }, { value: 'todo', label: 'To do' }, { value: 'in-progress', label: 'In progress' }, { value: 'done', label: 'Solved' }]}
          />
        </label>
      </div>
    );
  }
}
