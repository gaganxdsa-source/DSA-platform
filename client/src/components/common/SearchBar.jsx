import { Component } from 'react';
import { AppIcon } from './AppIcon.jsx';

/** A search box with a magnifier and a clear button. The page owns the text. */
export class SearchBar extends Component {
  render() {
    const { value, onChange, placeholder = 'Search...', className = '' } = this.props;
    return (
      <div className={`searchbar ${className}`} role="search">
        <AppIcon name="search" className="searchbar-icon" />
        <input
          type="search"
          className="searchbar-input"
          aria-label={placeholder}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <button type="button" className="searchbar-clear" onClick={() => onChange('')} aria-label="Clear the search" title="Clear">
            <AppIcon name="close" />
          </button>
        )}
      </div>
    );
  }
}
