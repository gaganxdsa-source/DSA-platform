import { Component, createRef } from 'react';
import { createPortal } from 'react-dom';
import { AppIcon } from './AppIcon.jsx';

/**
 * The app's own drop-down (replaces the browser's <select> list).
 * options: [{ value, label }]. onChange receives the chosen option's value.
 * The list is drawn on document.body with `fixed` positioning, so cards with overflow:hidden or transforms never clip or shift it.
 */
export class Dropdown extends Component {
  state = { open: false, active: 0, rect: null };

  button = createRef();

  list = createRef();

  componentWillUnmount() {
    this.stopListening();
  }

  selectedIndex() {
    const { options, value } = this.props;
    return Math.max(0, options.findIndex((option) => String(option.value) === String(value)));
  }

  startListening() {
    document.addEventListener('mousedown', this.onOutside);
    window.addEventListener('resize', this.close);
    window.addEventListener('scroll', this.onScroll, true);
  }

  stopListening() {
    document.removeEventListener('mousedown', this.onOutside);
    window.removeEventListener('resize', this.close);
    window.removeEventListener('scroll', this.onScroll, true);
  }

  onOutside = (event) => {
    if (this.button.current?.contains(event.target) || this.list.current?.contains(event.target)) return;
    this.close();
  };

  onScroll = (event) => {
    if (!this.list.current?.contains(event.target)) this.close();
  };

  open = () => {
    const rect = this.button.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const height = Math.min(this.props.options.length * 42 + 12, 320);
    const up = spaceBelow < height + 12 && rect.top > spaceBelow;
    this.setState({ open: true, active: this.selectedIndex(), rect: { left: rect.left, width: rect.width, top: up ? undefined : rect.bottom + 6, bottom: up ? window.innerHeight - rect.top + 6 : undefined, maxHeight: Math.max(160, (up ? rect.top : spaceBelow) - 20) } }, () => {
      this.list.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' });
    });
    this.startListening();
  };

  close = () => {
    this.stopListening();
    if (this.state.open) this.setState({ open: false });
  };

  choose(index) {
    const option = this.props.options[index];
    this.close();
    this.button.current?.focus();
    if (option && String(option.value) !== String(this.props.value)) this.props.onChange(option.value);
  }

  onKeyDown = (event) => {
    const { options } = this.props;
    const { open, active } = this.state;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        this.open();
      }
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = (active + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
      this.setState({ active: next }, () => this.list.current?.children[next]?.scrollIntoView({ block: 'nearest' }));
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.choose(active);
    } else if (event.key === 'Tab') {
      this.close();
    }
  };

  render() {
    const { options, ariaLabel, className = '' } = this.props;
    const { open, active, rect } = this.state;
    const selected = options[this.selectedIndex()];
    return (
      <div className={`dd ${className}`}>
        <button
          ref={this.button}
          type="button"
          className={`dd-button ${open ? 'dd-open' : ''}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={ariaLabel}
          onClick={() => (open ? this.close() : this.open())}
          onKeyDown={this.onKeyDown}
        >
          <span className="dd-value">{selected?.label}</span>
          <AppIcon name="down" className="dd-caret" />
        </button>
        {open && createPortal(
          <ul ref={this.list} className="dd-list" role="listbox" style={rect}>
            {options.map((option, index) => (
              <li
                key={String(option.value)}
                role="option"
                aria-selected={index === this.selectedIndex()}
                className={`dd-option ${index === active ? 'dd-active' : ''} ${index === this.selectedIndex() ? 'dd-selected' : ''}`}
                onMouseEnter={() => this.setState({ active: index })}
                onClick={() => this.choose(index)}
              >
                <span>{option.label}</span>
                {index === this.selectedIndex() && <AppIcon name="check" />}
              </li>
            ))}
          </ul>,
          document.body,
        )}
      </div>
    );
  }
}
