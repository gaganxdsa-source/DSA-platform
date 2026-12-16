import { Component, createRef } from 'react';
import { Link } from 'react-router-dom';
import { RoadGeometry } from '../../models/roadtrip/RoadGeometry.js';
import { SceneBuilder } from '../../models/roadtrip/SceneBuilder.js';
import { WorldCatalog } from '../../models/roadtrip/WorldTheme.js';
import { RoadProgressStore } from '../../models/roadtrip/RoadProgressStore.js';
import { navigationService } from '../../services/NavigationService.js';
import { RoadDefs } from './RoadDefs.jsx';
import { SceneryItem } from './SceneryItem.jsx';
import { Landmark, StopFlag } from './Landmark.jsx';
import { Vehicle } from './Vehicle.jsx';
import { AmbientLayer } from './AmbientLayer.jsx';
import { RoadHud } from './RoadHud.jsx';
import { AppIcon } from '../common/AppIcon.jsx';

const BAR_HEIGHT = 92;
const MAX_SCALE = 1.6;
const CONFETTI = ['#ffc933', '#ff6b5b', '#2fc08a', '#6c4cff', '#ffffff'];
const GLOW = { space: '#9b7bff', volcano: '#ff8f3d' };

/**
 * The topic page as a trip. The vehicle waits at the first unfinished section; when a section is finished
 * it drives to the next one and the road slides up. Only three sections are ever on screen.
 * A section is one lecture with its practice problems. Reaching a section opens it by itself.
 * Props: track (with sections).
 */
export class RoadTrip extends Component {
  host = createRef();

  timers = [];

  frame = 0;

  constructor(props) {
    super(props);
    const { track } = props;
    this.geometry = new RoadGeometry(track.sections.length);
    this.theme = WorldCatalog.forTrack(track.id);
    this.store = new RoadProgressStore(track.id);
    const builder = new SceneBuilder(this.theme, this.geometry);
    this.scenery = builder.scenery();
    this.ambient = builder.ambient();
    this.weatherDrops = builder.weather();
    this.gemSpots = builder.gems();
    this.segments = this.geometry.segmentPaths();

    const saved = this.store.load();
    const at = Math.min(saved.parked, this.targetIndex());
    this.state = { at, phase: at < this.targetIndex() ? 'waiting' : 'open', car: this.geometry.park(at), gems: saved.gems, weather: false, honk: false, browse: null, scale: 1, width: RoadGeometry.WIDTH, pageHeight: 900 };
  }

  componentDidMount() {
    this.measure();
    window.addEventListener('resize', this.measure);
    if (window.ResizeObserver && this.host.current) {
      this.observer = new ResizeObserver(this.measure);
      this.observer.observe(this.host.current);
    }
    this.afterSettle();
  }

  componentDidUpdate(previous) {
    if (this.doneSignature(previous.track) !== this.doneSignature(this.props.track)) this.afterSettle();
  }

  componentWillUnmount() {
    window.removeEventListener('resize', this.measure);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.observer?.disconnect();
    this.timers.forEach(clearTimeout);
    cancelAnimationFrame(this.frame);
  }

  get steps() {
    return this.props.track.sections;
  }

  sectionLink(section) {
    const { track } = this.props;
    return `/topics/${track.id}/${section.stepSlug}/${encodeURIComponent(section.key)}`;
  }

  openSection(section) {
    navigationService.navigate(this.sectionLink(section));
  }

  doneSignature(track) {
    return track.sections.map((step) => (step.done ? 1 : 0)).join('');
  }

  allDone() {
    return this.steps.every((step) => step.done);
  }

  /** The stop the vehicle should end up at: the first unfinished section, or the last one when all are done. */
  targetIndex() {
    const first = this.steps.findIndex((step) => !step.done);
    return first === -1 ? this.steps.length - 1 : first;
  }

  measure = () => {
    const host = this.host.current;
    if (!host) return;
    const width = host.clientWidth;
    const pageHeight = window.innerHeight;
    const stageHeight = BAR_HEIGHT + this.geometry.viewportHeight;
    const scale = Math.min(MAX_SCALE, width / RoadGeometry.WIDTH, pageHeight / stageHeight);
    this.setState({ scale, width, pageHeight });
  };

  later(action, ms) {
    this.timers.push(setTimeout(action, ms));
  }

  /** Called on load and whenever progress changes: drive if the vehicle is behind, otherwise settle. */
  afterSettle() {
    const target = this.targetIndex();
    const { at, phase } = this.state;
    if (phase === 'driving' || phase === 'sliding' || phase === 'cleared') return;
    if (at > target) {
      this.store.save(target, this.state.gems);
      this.setState({ at: target, car: this.geometry.park(target), phase: this.allDone() ? 'finished' : 'open' });
    } else if (at < target) {
      this.later(() => this.celebrateThenDrive(), 500);
    } else {
      this.setState({ phase: this.allDone() ? 'finished' : 'open' });
    }
  }

  celebrateThenDrive() {
    this.setState({ phase: 'cleared', browse: null });
    this.later(() => this.driveLeg(this.state.at), 1000);
  }

  driveLeg(from) {
    const startedAt = performance.now();
    const duration = 2400;
    const legGems = this.gemSpots.filter((gem) => gem.leg === from);
    this.setState({ phase: 'driving' });
    const step = (now) => {
      const u = Math.min(1, (now - startedAt) / duration);
      const eased = u < 0.5 ? 2 * u * u : 1 - ((-2 * u + 2) ** 2) / 2;
      const gems = { ...this.state.gems };
      legGems.forEach((gem) => {
        if (eased >= gem.t) gems[gem.id] = true;
      });
      this.setState({ car: this.geometry.driving(from, eased), gems });
      if (u < 1) this.frame = requestAnimationFrame(step);
      else this.arrive(from + 1);
    };
    this.frame = requestAnimationFrame(step);
  }

  arrive(index) {
    this.store.save(index, this.state.gems);
    this.setState({ at: index, phase: 'sliding', car: this.geometry.park(index) });
    this.later(() => {
      if (this.state.at < this.targetIndex()) this.celebrateThenDrive();
      else if (this.allDone()) this.setState({ phase: 'finished' });
      else {
        this.setState({ phase: 'open' });
        this.later(() => this.openSection(this.steps[this.state.at]), 700);
      }
    }, 1100);
  }

  honk = () => {
    this.setState({ honk: true });
    this.later(() => this.setState({ honk: false }), 1100);
  };

  toggleWeather = () => this.setState((state) => ({ weather: !state.weather }));

  viewIndex() {
    const last = Math.max(0, this.steps.length - RoadGeometry.VISIBLE);
    const wanted = this.state.browse ?? this.state.at;
    return Math.max(0, Math.min(wanted, last));
  }

  browse(delta) {
    const last = Math.max(0, this.steps.length - RoadGeometry.VISIBLE);
    this.setState({ browse: Math.max(0, Math.min(this.viewIndex() + delta, last)) });
  }

  /** Mouse wheel and trackpad: slide the road up and down to look at other sections. */
  onWheel = (event) => {
    if (this.state.phase === 'driving' || this.state.phase === 'sliding') return;
    this.browse(event.deltaY / (this.state.scale * RoadGeometry.SLOT));
  };

  /** Press and drag (or swipe on a phone) to slide the road. */
  onPointerDown = (event) => {
    if (event.button > 0 || this.state.phase === 'driving' || this.state.phase === 'sliding') return;
    this.drag = { y: event.clientY, view: this.viewIndex(), moved: 0 };
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
  };

  onPointerMove = (event) => {
    if (!this.drag) return;
    const dy = event.clientY - this.drag.y;
    this.drag.moved = Math.max(this.drag.moved, Math.abs(dy));
    if (this.drag.moved < 6) return;
    const last = Math.max(0, this.steps.length - RoadGeometry.VISIBLE);
    this.setState({ browse: Math.max(0, Math.min(this.drag.view - dy / (this.state.scale * RoadGeometry.SLOT), last)) });
  };

  onPointerUp = () => {
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.dragged = this.drag && this.drag.moved >= 6;
    this.drag = null;
  };

  /** A drag must not count as a click on a stop underneath it. */
  onClickCapture = (event) => {
    if (this.dragged) {
      event.preventDefault();
      event.stopPropagation();
      this.dragged = false;
    }
  };

  renderRoad() {
    const { theme, geometry } = this;
    const { road } = theme;
    const shadow = theme.glow ? GLOW[theme.id] : '#000';
    const shadowOpacity = theme.glow ? 0.4 : 0.25;
    const stops = this.steps.map((_, i) => geometry.stop(i));
    return (
      <svg className="rt-road" width={RoadGeometry.WIDTH} height={geometry.height} viewBox={`0 0 ${RoadGeometry.WIDTH} ${geometry.height}`} aria-hidden="true">
        {this.segments.map((d, i) => <path key={`s${i}`} d={d} transform="translate(4 7)" fill="none" stroke={shadow} strokeOpacity={shadowOpacity} strokeWidth={theme.glow ? 78 : 58} strokeLinecap="round" />)}
        {stops.map(([x, y], i) => <circle key={`h${i}`} cx={x} cy={y} r="52" transform="translate(4 7)" fill={shadow} fillOpacity={shadowOpacity} />)}
        {this.segments.map((d, i) => <path key={`e${i}`} d={d} fill="none" stroke={road.edge} strokeWidth="54" strokeLinecap="round" />)}
        {this.segments.map((d, i) => <path key={`l${i}`} d={d} fill="none" stroke={road.line} strokeWidth="46" strokeLinecap="round" />)}
        {this.segments.map((d, i) => <path key={`t${i}`} d={d} fill="none" stroke={road.top} strokeWidth="41" strokeLinecap="round" />)}
        {theme.plank > 0 && this.segments.map((d, i) => <path key={`p${i}`} d={d} fill="none" stroke="#2a1a0c" strokeOpacity={theme.plank} strokeWidth="40" strokeDasharray="3 9" />)}
        {this.segments.map((d, i) => <path key={`m${i}`} d={d} fill="none" stroke={road.mark} strokeOpacity=".85" strokeWidth="3" strokeDasharray="16 14" />)}
        {stops.map(([x, y], i) => (
          <g key={`c${i}`}>
            <circle cx={x} cy={y} r="52" fill={road.edge} />
            <circle cx={x} cy={y} r="48" fill={road.line} />
            <circle cx={x} cy={y} r="44" fill={road.top} />
          </g>
        ))}
      </svg>
    );
  }

  renderStop(step, i) {
    const { at } = this.state;
    const [x, y] = this.geometry.stop(i);
    const done = step.done;
    const locked = i > at && !done;
    const fog = i === at + 1 ? 0.45 : i > at + 1 ? 0.85 : 0;
    const badgeTone = done ? 'rt-badge-done' : locked ? 'rt-badge-locked' : 'rt-badge-now';
    const sub = done ? 'Done' : step.type === 'question' ? 'Question' : step.focus;
    return (
      <div key={step.key}>
        <div className="rt-fog" style={{ left: x - 100, top: y - 100, background: this.theme.fog, opacity: fog }} />
        <Landmark world={this.theme.landmark} locked={locked} style={{ left: x - 60, top: y - 66 }} />
        {done && <StopFlag style={{ left: x + 18, top: y - 76 }} />}
        <span className={`rt-badge ${badgeTone}`} style={{ left: x - 62, top: y - 62 }}>{done ? <AppIcon name="check" /> : locked ? <AppIcon name="lock" /> : i + 1}</span>
        {locked ? (
          <div className="rt-pill rt-pill-locked" style={{ left: x - 105, top: y + RoadGeometry.STOP_RADIUS + 10 }} title="Finish the sections before this one to unlock it">
            <strong>{step.title}</strong>
            <span>Locked</span>
          </div>
        ) : (
          <Link className="rt-pill" style={{ left: x - 105, top: y + RoadGeometry.STOP_RADIUS + 10 }} to={this.sectionLink(step)}>
            <strong>{step.title}</strong>
            <span>{sub}</span>
          </Link>
        )}
        {i === at && this.state.phase === 'open' && !this.allDone() && (
          <Link className="rt-start rt-pop" style={{ left: x - 38, top: y - RoadGeometry.STOP_RADIUS - 44 }} to={this.sectionLink(step)}>
            {this.startedAnything() ? 'Open' : 'Start'}
          </Link>
        )}
      </div>
    );
  }

  /** True once any section is finished or any problem solved, so the button says Open instead of Start. */
  startedAnything() {
    return this.steps.some((step) => step.done || step.challenges.some((c) => c.status === 'done'));
  }

  renderGems() {
    const { gems } = this.state;
    return this.gemSpots.map((gem) => {
      const style = { left: gem.x, top: gem.y };
      return gems[gem.id] ? null : (
        <div key={gem.id} className="rt-gem" style={style}>
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <circle cx="15" cy="15" r="12" fill="#ffc933" stroke="#231a3d" strokeWidth="2.5" />
            <circle cx="15" cy="15" r="7" fill="none" stroke="#b8620a" strokeWidth="2" />
            <path d="M15 9l1.8 4 4.2.4-3.2 2.8 1 4.2-3.8-2.3-3.8 2.3 1-4.2L9 13.4l4.2-.4z" fill="#fff6c8" />
          </svg>
        </div>
      );
    });
  }

  renderConfetti() {
    const [x, y] = this.geometry.stop(this.state.at);
    return Array.from({ length: 24 }, (_, k) => {
      const angle = (k / 24) * Math.PI * 2 + (k % 3) * 0.2;
      const distance = 70 + ((k * 37) % 90);
      const style = { left: x, top: y - 10, '--dx': `${Math.round(Math.cos(angle) * distance)}px`, '--dy': `${Math.round(Math.sin(angle) * distance - 30)}px`, background: CONFETTI[k % CONFETTI.length] };
      return <div key={k} className="rt-conf" style={style} />;
    });
  }

  renderFinished() {
    return (
      <div className="rt-finished rt-pop">
        <h2>Topic complete</h2>
        <p>Every section is done. Tap any stop to revise it before the exam.</p>
        <Link className="btn btn-primary" to="/dsa">DSA Topics</Link>
      </div>
    );
  }

  render() {
    const { track } = this.props;
    const { theme, geometry } = this;
    const { at, phase, car, weather, honk, scale, width, pageHeight } = this.state;
    const stageWidth = width / scale;
    const offsetX = (stageWidth - RoadGeometry.WIDTH) / 2;
    const view = this.viewIndex();
    const travelling = phase === 'cleared';
    const solved = this.steps.reduce((sum, step) => sum + step.challenges.filter((c) => c.status === 'done').length, 0);
    const gemCount = Object.keys(this.state.gems).length;
    const viewportHeight = geometry.viewportHeight;
    const rainy = weather && theme.weather.kind !== 'meteor';
    const stageHeight = BAR_HEIGHT + viewportHeight;
    return (
      <div className="rt-wrap" ref={this.host} style={{ background: theme.bg, minHeight: pageHeight }}>
        <RoadDefs />
        <div className="rt-frame" style={{ width, height: stageHeight * scale }}>
          <div className="rt-stage" style={{ width: stageWidth, height: stageHeight, transform: `scale(${scale})` }}>
            <div className="rt-world" style={{ height: stageHeight, background: theme.bg }} onWheel={this.onWheel} onPointerDown={this.onPointerDown} onClickCapture={this.onClickCapture}>
              <RoadHud
                trackId={track.id}
                title={track.title}
                tagline={track.tagline}
                section={Math.min(at + 1, this.steps.length)}
                solved={solved}
                gems={gemCount}
                weatherOn={weather}
                weatherLabel={theme.weather.label}
                onToggleWeather={this.toggleWeather}
              />
              <div className="rt-track" style={{ height: geometry.height, transition: this.state.browse === null ? undefined : 'none', transform: `translate(${offsetX}px, ${BAR_HEIGHT - view * RoadGeometry.SLOT}px)` }}>
                {this.scenery.map((item, index) => <SceneryItem key={index} kind={item.kind} className={item.className} style={item.style} />)}
                {this.renderRoad()}
                {this.steps.map((step, i) => this.renderStop(step, i))}
                {this.renderGems()}
                <Vehicle kind={theme.vehicle} moving={phase === 'driving'} style={{ left: Math.round(car.x - 33), top: Math.round(car.y - 18), transform: `rotate(${car.ang.toFixed(1)}deg)` }} />
                <button type="button" className="rt-hit" aria-label="Honk the horn" onClick={this.honk} style={{ left: Math.round(car.x - 36), top: Math.round(car.y - 22) }} />
                {honk && <div className="rt-honk rt-pop" style={{ left: Math.round(car.x - 38), top: Math.round(car.y - 62) }}>{theme.honk}</div>}
                {travelling && this.renderConfetti()}
              </div>
              <div className="rt-shade" style={{ opacity: rainy ? theme.weather.shade : 0 }} />
              <AmbientLayer theme={theme} ambient={this.ambient} weatherDrops={this.weatherDrops} weatherOn={weather} />
              {phase === 'finished' && this.renderFinished()}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
