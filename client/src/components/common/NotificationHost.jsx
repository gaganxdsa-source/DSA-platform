import { Component } from 'react';
import { notifications } from '../../services/NotificationService.js';

/** Draws the app's toasts and confirm dialog. Mounted once in the layout. */
export class NotificationHost extends Component {
  componentDidMount() {
    this.unsubscribe = notifications.subscribe(() => this.forceUpdate());
    window.addEventListener('keydown', this.onKey);
  }

  componentWillUnmount() {
    this.unsubscribe?.();
    window.removeEventListener('keydown', this.onKey);
  }

  onKey = (event) => {
    if (event.key === 'Escape' && notifications.dialog) notifications.answer(false);
  };

  renderDialog() {
    const dialog = notifications.dialog;
    if (!dialog) return null;
    return (
      <div className="dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && notifications.answer(false)}>
        <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
          <h2 id="dialog-title">{dialog.title}</h2>
          {dialog.message && <p>{dialog.message}</p>}
          <div className="dialog-actions">
            <button type="button" className="btn" onClick={() => notifications.answer(false)}>{dialog.cancelLabel}</button>
            <button type="button" className={`btn ${dialog.tone === 'danger' ? 'btn-danger' : 'btn-primary'}`} autoFocus onClick={() => notifications.answer(true)}>
              {dialog.confirmLabel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  render() {
    return (
      <>
        <div className="toast-stack" aria-live="polite">
          {notifications.toasts.map((toast) => (
            <div key={toast.id} className={`toast toast-${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'}>
              <span>{toast.message}</span>
              <button type="button" className="toast-close" aria-label="Dismiss" onClick={() => notifications.dismiss(toast.id)}>×</button>
            </div>
          ))}
        </div>
        {this.renderDialog()}
      </>
    );
  }
}
