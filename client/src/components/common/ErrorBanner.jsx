import { Component } from 'react';

export class ErrorBanner extends Component {
  render() {
    const { message, onRetry } = this.props;
    return (
      <div className="banner banner-error" role="alert">
        <span>{message}</span>
        {onRetry && (
          <button type="button" className="btn btn-small" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }
}
