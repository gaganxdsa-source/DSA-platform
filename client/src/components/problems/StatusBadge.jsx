import { Component } from 'react';
import { Badge } from '../common/Badge.jsx';

export class StatusBadge extends Component {
  render() {
    const { status } = this.props;
    const config = {
      done: { tone: 'success', label: 'Solved' },
      'in-progress': { tone: 'warning', label: 'In progress' },
      todo: { tone: 'neutral', label: 'To do' },
    }[status] || { tone: 'neutral', label: status };
    return <Badge tone={config.tone}>{config.label}</Badge>;
  }
}
