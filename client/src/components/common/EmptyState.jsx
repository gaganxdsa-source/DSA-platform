import { Component } from 'react';

export class EmptyState extends Component {
  render() {
    const { title, children } = this.props;
    return (
      <div className="empty">
        <strong>{title}</strong>
        {children && <p className="muted">{children}</p>}
      </div>
    );
  }
}
