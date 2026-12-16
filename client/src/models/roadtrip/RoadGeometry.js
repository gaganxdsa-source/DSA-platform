/** The shape of the road: where each stop sits and how the road curves between stops. All sizes are in stage pixels. */
export class RoadGeometry {
  static WIDTH = 900;

  /** Scenery is drawn this far beyond each side of the road so wide screens are filled too. */
  static EXTRA = 700;

  static get CANVAS() {
    return RoadGeometry.WIDTH + 2 * RoadGeometry.EXTRA;
  }

  static SLOT = 280;

  static STOP_RADIUS = 50;

  static VISIBLE = 3;

  static GEM_STOPS = [0.2, 0.4, 0.6, 0.8];

  constructor(stopCount) {
    this.stopCount = stopCount;
  }

  get height() {
    return this.stopCount * RoadGeometry.SLOT;
  }

  get viewportHeight() {
    return Math.min(this.stopCount, RoadGeometry.VISIBLE) * RoadGeometry.SLOT;
  }

  /** Centre of stop i. Stops zigzag left and right. */
  stop(i) {
    return [i % 2 === 0 ? 170 : 730, 130 + i * RoadGeometry.SLOT];
  }

  /** Where the vehicle waits at a stop. */
  park(i) {
    const [x, y] = this.stop(i);
    return { x, y: y + 34, ang: 0 };
  }

  /** SVG path for the road from stop i to stop i + 1. */
  segmentPath(i) {
    const [x1, y1] = this.stop(i);
    const [x2, y2] = this.stop(i + 1);
    const my = (y1 + y2) / 2;
    return `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
  }

  segmentPaths() {
    return Array.from({ length: this.stopCount - 1 }, (_, i) => this.segmentPath(i));
  }

  /** Point and heading (degrees) at t (0 to 1) along the road from stop i to stop i + 1. */
  along(i, t) {
    const [x1, y1] = this.stop(i);
    const [x2, y2] = this.stop(i + 1);
    const my = (y1 + y2) / 2;
    const u = 1 - t;
    const x = u * u * u * x1 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x2;
    const y = u * u * u * y1 + 3 * u * u * t * my + 3 * u * t * t * my + t * t * t * y2;
    const dx = 6 * u * t * (x2 - x1);
    const dy = 3 * u * u * (my - y1) + 3 * t * t * (y2 - my);
    return { x, y, ang: (Math.atan2(dy, dx) * 180) / Math.PI };
  }

  /** The vehicle position while driving: it pulls out of the parking spot and settles into the next one. */
  driving(i, eased) {
    const p = this.along(i, eased);
    const w = Math.max(0, Math.min(1, eased / 0.08, (1 - eased) / 0.08));
    return { x: p.x, y: p.y + 34 * (1 - w), ang: p.ang * w };
  }

  /** Left edge of the info card for stop i: it opens on the side away from the stop's own corner. */
  cardLeft(i, cardWidth) {
    const [x] = this.stop(i);
    return x < 400 ? x + RoadGeometry.STOP_RADIUS + 24 : x - RoadGeometry.STOP_RADIUS - 24 - cardWidth;
  }

  /** Every point on every segment, used to keep scenery off the road. */
  roadSamples() {
    const samples = [];
    for (let i = 0; i < this.stopCount - 1; i += 1) {
      for (let k = 0; k <= 30; k += 1) {
        const p = this.along(i, k / 30);
        samples.push([p.x, p.y]);
      }
    }
    return samples;
  }

  /** Rectangles (x1, y1, x2, y2) that scenery must avoid: the info card and the name label of each stop. */
  reservedBoxes(cardWidth) {
    const boxes = [];
    for (let i = 0; i < this.stopCount; i += 1) {
      const [x, y] = this.stop(i);
      const left = this.cardLeft(i, cardWidth);
      boxes.push([left - 14, y - 130, left + cardWidth + 14, y + 150]);
      boxes.push([x - 120, y + RoadGeometry.STOP_RADIUS + 4, x + 120, y + RoadGeometry.STOP_RADIUS + 70]);
    }
    return boxes;
  }
}
