import { RoadGeometry } from './RoadGeometry.js';

const WIDE = RoadGeometry.CANVAS / RoadGeometry.WIDTH;

/** Size range and colours of each kind of scenery. A world can override colours with its `look`. */
const LOOK = {
  pine: { s: [60, 92], a: ['#1d6b3b', '#26803f', '#16592f'], b: '#4cae68' },
  oak: { s: [60, 90], a: ['#3f8f3a', '#4e9d41', '#2f7d35'], b: '#93d672' },
  bush: { s: [34, 54], a: ['#2f8a3c', '#3c9a45'], b: '#8fdc7a' },
  rock: { s: [28, 46], a: ['#8d8a96'], b: '#c3c0cc' },
  pond: { s: [90, 130], a: ['#6fc2e6'], b: '#ffffff' },
  palm: { s: [70, 104], a: ['#1f9a50', '#188a45'], b: '#5fd48a' },
  fern: { s: [40, 62], a: ['#2faa5a', '#1f8f4a'], b: '#7fe0a0' },
  coral: { s: [44, 70], a: ['#ff6b5b', '#ff8fb8', '#ffc933'], b: '#ffffff' },
  weed: { s: [44, 74], a: ['#2fa86a', '#1f8f55'], b: '#8fe6b2' },
  fish: { s: [36, 54], a: ['#ff9a3c', '#8f6cff', '#ff6b8b'], b: '#ffffff' },
  bubble: { s: [14, 26], a: ['#ffffff'], b: '#ffffff' },
  star: { s: [14, 30], a: ['#ffe27a'], b: '#fff' },
  dot: { s: [4, 8], a: ['#ffffff'], b: '#fff' },
  planet: { s: [56, 90], a: ['#ff8f5b', '#5bb8ff', '#c46bff'], b: '#231a3d' },
  ring: { s: [80, 110], a: ['#ffc933'], b: '#fff6e5' },
  cactus: { s: [46, 74], a: ['#3f9a5a', '#2f8a4a'], b: '#8fe0a8' },
  snowpine: { s: [60, 92], a: ['#2f6b5a', '#3a7d6a'], b: '#ffffff' },
  snowman: { s: [44, 60], a: ['#e8402f', '#3a7de8'], b: '#ffffff' },
};

/** Which CSS animation each kind of scenery plays. */
const MOTION = {
  pine: 'rt-sway', oak: 'rt-sway', bush: 'rt-sway', palm: 'rt-sway', fern: 'rt-sway', weed: 'rt-sway', cactus: 'rt-sway',
  snowpine: 'rt-sway', snowman: 'rt-sway', coral: 'rt-flt', fish: 'rt-swim', bubble: 'rt-rise', star: 'rt-twk', dot: 'rt-twk',
  planet: 'rt-flt', ring: 'rt-flt', pond: 'rt-rip', rock: '',
};

const NO_AVOID = new Set(['star', 'dot', 'bubble']);

/** Builds the scenery, ambient sparkles and weather particles for one world. The same inputs always give the same picture. */
export class SceneBuilder {
  constructor(theme, geometry) {
    this.theme = theme;
    this.geometry = geometry;
  }

  static random(seed) {
    let s = seed;
    return () => {
      s = (s * 16807) % 2147483647;
      return s / 2147483647;
    };
  }

  look(kind) {
    const base = LOOK[kind];
    const over = this.theme.look?.[kind];
    return over ? { ...base, ...over } : base;
  }

  /** Scenery items, sorted so that lower items draw on top. */
  scenery() {
    const { theme, geometry } = this;
    const rand = SceneBuilder.random(11 + theme.name.length * 17);
    const { stopCount } = geometry;
    const road = geometry.roadSamples();
    const boxes = geometry.reservedBoxes(400);
    const nodes = Array.from({ length: stopCount }, (_, i) => geometry.stop(i));
    const bag = theme.mix.flatMap(([kind, count]) => Array(count).fill(kind));
    const free = (x, y, half) => {
      if (road.some(([px, py]) => Math.hypot(px - x, py - y) < 44 + half)) return false;
      if (nodes.some(([px, py]) => Math.hypot(px - x, py - y) < 76 + half)) return false;
      if (boxes.some((b) => x > b[0] - half && x < b[2] + half && y > b[1] - half && y < b[3] + half)) return false;
      return x > -RoadGeometry.EXTRA + 12 && x < RoadGeometry.WIDTH + RoadGeometry.EXTRA - 12;
    };

    const items = [];
    for (let k = 0; k < Math.round(stopCount * 4 * WIDE); k += 1) {
      const big = 150 + rand() * 120;
      items.push({ kind: 'patch', still: true, x: -RoadGeometry.EXTRA + rand() * (RoadGeometry.CANVAS - 100), y: -120 + rand() * (geometry.height + 120), w: big * 1.8, h: big, a: theme.ground[k % 2], b: '#fff', z: 0 });
    }
    const count = Math.round((stopCount + 0.4) * (theme.starCount ? 16 : 15) * (1 + (WIDE - 1) * 0.75));
    for (let k = 0; k < count; k += 1) {
      const kind = bag[Math.floor(rand() * bag.length)];
      const look = this.look(kind);
      const size = look.s[0] + rand() * (look.s[1] - look.s[0]);
      for (let tries = 0; tries < 50; tries += 1) {
        const x = -RoadGeometry.EXTRA + 20 + rand() * (RoadGeometry.CANVAS - 40);
        const y = -100 + rand() * (geometry.height + 90);
        if (NO_AVOID.has(kind) || free(x, y, size / 2)) {
          items.push({
            kind, motion: MOTION[kind] || '', duration: (4 + rand() * 4).toFixed(1), delay: (rand() * 8).toFixed(1),
            x, y, w: kind === 'pond' ? size * 1.7 : kind === 'fish' ? size * 1.4 : size, h: size,
            a: look.a[Math.floor(rand() * look.a.length)], b: look.b, z: Math.round(y),
          });
          break;
        }
      }
    }
    items.sort((p, q) => p.z - q.z);
    return items.map((item) => ({
      kind: item.kind,
      className: item.still ? 'rt-still' : item.motion,
      style: {
        left: Math.round(item.x - item.w / 2), top: Math.round(item.y - item.h / 2), width: Math.round(item.w), height: Math.round(item.h),
        '--a': item.a, '--b': item.b, animationDuration: `${item.duration || 1}s`, animationDelay: `-${item.delay || 0}s`,
      },
    }));
  }

  /** Small glowing or floating specks that stay on screen while the road slides. */
  ambient() {
    const { ambient } = this.theme;
    if (!ambient || ambient.kind === 'none') return [];
    const rand = SceneBuilder.random(99 + this.theme.name.length);
    const bubbles = ambient.kind === 'bub';
    const snow = ambient.kind === 'snow';
    const count = Math.round((bubbles ? 16 : snow ? 40 : 22) * WIDE);
    return Array.from({ length: count }, () => {
      const size = bubbles ? 8 + rand() * 18 : snow ? 3 + rand() * 5 : 4 + rand() * 5;
      const className = bubbles ? 'rt-bub' : snow ? 'rt-snowfall' : 'rt-spark';
      const duration = bubbles ? 7 + rand() * 6 : snow ? 9 + rand() * 8 : 6 + rand() * 5;
      const style = {
        left: Math.round(rand() * RoadGeometry.CANVAS), top: Math.round(bubbles ? 800 + rand() * 60 : snow ? -20 : rand() * 800),
        width: Math.round(size), height: Math.round(size), animationDelay: `-${(rand() * 12).toFixed(1)}s`, animationDuration: `${duration.toFixed(1)}s`,
      };
      if (ambient.colour) {
        style.background = ambient.colour;
        style.boxShadow = `0 0 10px 3px ${ambient.colour}`;
      }
      return { className, style };
    });
  }

  /** Weather particles. They are only drawn while the weather button is on. */
  weather() {
    const { weather } = this.theme;
    const rand = SceneBuilder.random(77 + this.theme.name.length);
    if (weather.kind === 'meteor') {
      return Array.from({ length: 8 }, () => ({
        className: 'rt-shoot',
        style: { left: Math.round(rand() * 900), top: Math.round(rand() * 500), animationDelay: `-${(rand() * 5).toFixed(1)}s`, animationDuration: `${(3 + rand() * 3).toFixed(1)}s` },
      }));
    }
    const sand = weather.kind === 'sand';
    const flake = weather.kind === 'flake';
    const colour = weather.colour || (sand ? 'rgba(255,230,170,.8)' : flake ? 'rgba(255,255,255,.95)' : this.theme.name === 'Ocean' ? 'rgba(255,255,255,.7)' : 'rgba(200,225,255,.65)');
    return Array.from({ length: Math.round((flake ? 70 : 60) * WIDE) }, () => {
      const style = { background: colour, animationDelay: `-${(rand() * 1.2).toFixed(2)}s` };
      if (sand) {
        style.top = Math.round(rand() * 840);
        style.animationDuration = `${(0.5 + rand() * 0.5).toFixed(2)}s`;
        return { className: 'rt-sand', style };
      }
      if (flake) {
        style.left = Math.round(rand() * RoadGeometry.CANVAS);
        style.width = style.height = Math.round(4 + rand() * 5);
        style.animationDuration = `${(2.4 + rand() * 2).toFixed(2)}s`;
        return { className: 'rt-flake', style };
      }
      style.left = Math.round(rand() * RoadGeometry.CANVAS);
      style.animationDuration = `${(0.5 + rand() * 0.4).toFixed(2)}s`;
      return { className: 'rt-rain', style };
    });
  }

  /** Gems sit on the road between stops. */
  gems() {
    const gems = [];
    for (let i = 0; i < this.geometry.stopCount - 1; i += 1) {
      RoadGeometry.GEM_STOPS.forEach((t, k) => {
        const p = this.geometry.along(i, t);
        gems.push({ id: `${i}-${k}`, leg: i, t, x: Math.round(p.x - 15), y: Math.round(p.y - 15) });
      });
    }
    return gems;
  }
}
