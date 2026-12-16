import { Component } from 'react';
import { Dropdown } from '../common/Dropdown.jsx';
import { Card } from '../common/Card.jsx';

/** Choose topics, size, difficulty and mode, then start. */
export class QuizSetup extends Component {
  toggleTopic = (slug) => {
    const { config, onChange } = this.props;
    const topics = config.topics.includes(slug) ? config.topics.filter((item) => item !== slug) : [...config.topics, slug];
    onChange({ ...config, topics });
  };

  selectGroup = (group, select) => {
    const { config, onChange } = this.props;
    const slugs = group.topics.filter((topic) => topic.questionCount > 0).map((topic) => topic.slug);
    const others = config.topics.filter((slug) => !slugs.includes(slug));
    onChange({ ...config, topics: select ? [...others, ...slugs] : others });
  };

  setValue = (field) => (chosen) => {
    const { config, onChange } = this.props;
    const value = field === 'count' ? Number(chosen) : chosen;
    onChange({ ...config, [field]: value });
  };

  render() {
    const { config, groups, onStart, starting } = this.props;
    return (
      <>
        <Card title="Pick topics" subtitle="Leave everything unticked for a mixed quiz across all topics">
          {groups.map((group) => (
            <fieldset key={group.name} className="topic-fieldset">
              <legend>
                {group.name}{' '}
                <button type="button" className="link-button" onClick={() => this.selectGroup(group, true)}>
                  select all
                </button>{' '}
                <button type="button" className="link-button" onClick={() => this.selectGroup(group, false)}>
                  clear
                </button>
              </legend>
              <div className="check-grid">
                {group.topics
                  .filter((topic) => topic.questionCount > 0)
                  .map((topic) => (
                    <label key={topic.slug} className="check-chip">
                      <input type="checkbox" checked={config.topics.includes(topic.slug)} onChange={() => this.toggleTopic(topic.slug)} />
                      <span>
                        {topic.title} <small>({topic.questionCount})</small>
                      </span>
                    </label>
                  ))}
              </div>
            </fieldset>
          ))}
        </Card>

        <Card title="Settings">
          <div className="filters">
            <label>
              Questions
              <Dropdown ariaLabel="Questions" value={config.count} onChange={this.setValue('count')} options={[10, 15, 20, 30].map((count) => ({ value: count, label: String(count) }))} />
            </label>
            <label>
              Difficulty
              <Dropdown ariaLabel="Difficulty" value={config.difficulty} onChange={this.setValue('difficulty')} options={[{ value: '', label: 'Any' }, { value: 'Easy', label: 'Easy' }, { value: 'Medium', label: 'Medium' }, { value: 'Hard', label: 'Hard' }]} />
            </label>
            <label>
              Mode
              <Dropdown ariaLabel="Mode" value={config.mode} onChange={this.setValue('mode')} options={[{ value: 'practice', label: 'Practice: instant answers' }, { value: 'timed', label: 'Timed: 90 seconds per question' }]} />
            </label>
          </div>
          <button type="button" className="btn btn-primary" disabled={starting} onClick={onStart}>
            {starting ? 'Starting...' : 'Start quiz'}
          </button>
        </Card>
      </>
    );
  }
}
