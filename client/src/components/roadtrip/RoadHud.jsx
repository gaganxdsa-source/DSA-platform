import { Component } from 'react';
import { BackButton } from '../common/BackButton.jsx';
import { AppIcon } from '../common/AppIcon.jsx';

const LEVELS = ['Rookie', 'Scout', 'Explorer', 'Navigator', 'Pathfinder', 'Legend'];
const XP_PER_LEVEL = 30;

/** The bar across the top of the trip: topic name, score, level, weather button and the way back to all topics. */
export class RoadHud extends Component {
  static xp(solved, gems) {
    return solved * 10 + gems * 2;
  }

  render() {
    const { trackId, title, tagline, section, solved, gems, weatherOn, weatherLabel, onToggleWeather } = this.props;
    const xp = RoadHud.xp(solved, gems);
    const level = Math.floor(xp / XP_PER_LEVEL) + 1;
    const fill = Math.max(6, Math.round((100 * (xp % XP_PER_LEVEL)) / XP_PER_LEVEL));
    return (
      <header className="rt-bar">
        <div className="rt-bar-lead">
          <BackButton to="/dsa" />
          <div className="rt-bar-title">
          <h1><AppIcon topic={trackId} />{title}</h1>
          <p>{tagline}</p>
          </div>
        </div>
        <div className="rt-hud-card">
          <div className="rt-hud-line">
            <span>Section {section}</span>
            <span className="rt-sep">|</span>
            <span>{solved} {solved === 1 ? 'problem' : 'problems'} solved</span>
            <span className="rt-sep">|</span>
            <span>{gems} {gems === 1 ? 'gem' : 'gems'}</span>
          </div>
          <div className="rt-hud-level">
            <span>Level {level} - {LEVELS[Math.min(level - 1, LEVELS.length - 1)]}</span>
            <div className="rt-xp"><div className="rt-xp-fill" style={{ width: `${fill}%` }} /></div>
          </div>
        </div>
        <div className="rt-bar-actions">
          <button type="button" className={`btn btn-small rt-weather ${weatherOn ? 'rt-weather-on' : ''}`} aria-pressed={weatherOn} onClick={onToggleWeather}>
            {weatherOn ? 'Stop' : 'Start'} {weatherLabel}
          </button>
        </div>
      </header>
    );
  }
}
