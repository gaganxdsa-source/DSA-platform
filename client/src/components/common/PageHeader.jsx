import { Component } from 'react';
import { BackButton } from './BackButton.jsx';

export class PageHeader extends Component {
  render() {
    const { title, subtitle, actions, back = true, backTo } = this.props;
    return (
      <header className="page-header">
        <div>
          {back && <BackButton to={backTo} />}
          <h1>{title}</h1>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        {actions && <div className="page-actions">{actions}</div>}
      </header>
    );
  }
}
