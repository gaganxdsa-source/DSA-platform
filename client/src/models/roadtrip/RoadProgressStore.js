import { sessionService } from '../../services/SessionService.js';

const PREFIX = 'infosys-prep:road:';

/** Remembers, per topic, which stop the vehicle last parked at and which gems were picked up. */
export class RoadProgressStore {
  constructor(trackId) {
    this.key = sessionService.storageKey(`${PREFIX}${trackId}`);
  }

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(this.key) || '{}');
      return { parked: Number.isInteger(saved.parked) ? saved.parked : 0, gems: saved.gems || {} };
    } catch {
      return { parked: 0, gems: {} };
    }
  }

  save(parked, gems) {
    try {
      localStorage.setItem(this.key, JSON.stringify({ parked, gems }));
    } catch {
      /* storage full or blocked: the road still works, it just forgets */
    }
  }
}
