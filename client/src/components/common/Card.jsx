import { Component } from 'react';

export class Card extends Component {
  render() {
    const { title, subtitle, actions, className = '', children } = this.props;
    return (
      <section className={`card ${className}`}>
        {(title || actions) && (
          <header className="card-header">
            <div>
              {title && <h2 className="card-title">{title}</h2>}
              {subtitle && <p className="card-subtitle">{subtitle}</p>}
            </div>
            {actions && <div className="card-actions">{actions}</div>}
          </header>
        )}
        {children}
      </section>
    );
  }
}
