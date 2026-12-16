/**
 * The app's own messages: toasts for errors and good news, and a confirm dialog
 * in place of the browser's window.confirm. NotificationHost draws what is queued here.
 */
class NotificationService {
  #listeners = new Set();

  #nextId = 1;

  toasts = [];

  dialog = null;

  subscribe(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #emit() {
    this.#listeners.forEach((listener) => listener());
  }

  /** Shows a message for a few seconds. tone: 'error' | 'success' | 'info'. */
  toast(message, tone = 'info', ms = 5000) {
    const id = this.#nextId++;
    this.toasts = [...this.toasts, { id, message, tone }];
    this.#emit();
    setTimeout(() => this.dismiss(id), tone === 'error' ? Math.max(ms, 7000) : ms);
  }

  error(message) {
    this.toast(message, 'error');
  }

  success(message) {
    this.toast(message, 'success');
  }

  dismiss(id) {
    this.toasts = this.toasts.filter((toast) => toast.id !== id);
    this.#emit();
  }

  /** Asks the user to confirm. Resolves true on OK, false on Cancel, Esc or clicking outside. */
  confirm({ title, message, confirmLabel = 'OK', cancelLabel = 'Cancel', tone = 'primary' }) {
    return new Promise((resolve) => {
      this.dialog = { title, message, confirmLabel, cancelLabel, tone, resolve };
      this.#emit();
    });
  }

  answer(result) {
    const dialog = this.dialog;
    this.dialog = null;
    this.#emit();
    dialog?.resolve(result);
  }
}

export const notifications = new NotificationService();
