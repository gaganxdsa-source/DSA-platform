import { Component } from 'react';
import { AppIcon } from './AppIcon.jsx';
import { navigationService } from '../../services/NavigationService.js';

/** Goes back to the page the user came from. With `to` it always goes to that page; with `fallback` it is used when the user landed here directly. */
export class BackButton extends Component {
  go = () => {
    const { fallback = '/', to } = this.props;
    if (to) {
      navigationService.navigate(to);
      return;
    }
    const cameFromApp = (window.history.state?.idx ?? 0) > 0;
    if (cameFromApp) navigationService.router.navigate(-1);
    else navigationService.navigate(fallback);
  };

  render() {
    const { className = 'btn btn-small', label = 'Back' } = this.props;
    return (
      <button type="button" className={`${className} back-btn`} onClick={this.go} title="Go back" aria-label="Go back">
        <AppIcon name="back" /> {label}
      </button>
    );
  }
}
