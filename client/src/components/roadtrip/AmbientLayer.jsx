import { Component } from 'react';

const BIRD = (
  <svg className="rt-flap" width="30" height="16" viewBox="0 0 30 16" aria-hidden="true">
    <path d="M2 12Q9 0 15 10Q21 0 28 12" fill="none" stroke="#231a3d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/**
 * Everything that moves on top of the scenery and stays still while the road slides:
 * clouds, birds, light rays, shooting stars, drifting sparkles and the weather.
 */
export class AmbientLayer extends Component {
  renderParticles(list) {
    return list.map((particle, index) => <div key={index} className={particle.className} style={particle.style} />);
  }

  render() {
    const { theme, ambient, weatherDrops, weatherOn } = this.props;
    const weather = theme.weather;
    return (
      <>
        {theme.clouds && (
          <>
            <div className="rt-cloud" style={{ left: 0, top: 80, width: 380, height: 150 }} />
            <div className="rt-cloud" style={{ left: 0, top: 430, width: 300, height: 120, animationDelay: '-30s', animationDuration: '90s' }} />
            <div className="rt-cloud" style={{ left: 0, top: 700, width: 340, height: 130, animationDelay: '-55s' }} />
          </>
        )}
        {theme.birds && (
          <>
            <div className="rt-bird" style={{ top: 120, animationDelay: '-4s' }}>{BIRD}</div>
            <div className="rt-bird" style={{ top: 170, animationDelay: '-5.2s', animationDuration: '20s', transform: 'scale(.75)' }}>{BIRD}</div>
            <div className="rt-bird" style={{ top: 520, animationDelay: '-11s', animationDuration: '24s' }}>{BIRD}</div>
          </>
        )}
        {theme.rays && (
          <>
            <div className="rt-ray" style={{ left: 120 }} />
            <div className="rt-ray" style={{ left: 380, width: 150, animationDelay: '-3s' }} />
            <div className="rt-ray" style={{ left: 660, animationDelay: '-6s' }} />
          </>
        )}
        {theme.shooting && (
          <>
            <div className="rt-shoot" style={{ left: 40, top: 60 }} />
            <div className="rt-shoot" style={{ left: 120, top: 380, animationDelay: '-3.4s' }} />
            <div className="rt-shoot" style={{ left: 10, top: 640, animationDelay: '-5.2s', animationDuration: '9s' }} />
          </>
        )}
        {this.renderParticles(ambient)}
        {weatherOn && this.renderParticles(weatherDrops)}
        {weatherOn && weather.storm && <div className="rt-flash" />}
        {theme.timeOfDay && <div className="rt-tod" />}
        <div className="rt-vignette" />
      </>
    );
  }
}
