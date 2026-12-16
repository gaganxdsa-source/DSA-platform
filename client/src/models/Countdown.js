/** Time remaining until a target moment. */
export class Countdown {
  constructor(targetIso) {
    this.target = new Date(targetIso).getTime();
  }

  remaining(now = Date.now()) {
    const total = Math.max(0, this.target - now);
    return {
      total,
      done: total === 0,
      days: Math.floor(total / 86_400_000),
      hours: Math.floor((total % 86_400_000) / 3_600_000),
      minutes: Math.floor((total % 3_600_000) / 60_000),
      seconds: Math.floor((total % 60_000) / 1000),
    };
  }
}
