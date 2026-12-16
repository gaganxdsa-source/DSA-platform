const HOUR = 3_600_000;

/**
 * Leitner boxes compressed for a 4-day sprint.
 * Box 1 is "see again right away"; box 5 is "mastered".
 */
export class LeitnerScheduler {
  constructor() {
    this.intervalsMs = { 1: 0, 2: 3 * HOUR, 3: 10 * HOUR, 4: 24 * HOUR, 5: 48 * HOUR };
    this.maxBox = 5;
  }

  nextState(card, rating, now = new Date()) {
    let box = card.box;
    let lapses = card.lapses;

    if (rating === 'again') {
      box = 1;
      lapses += 1;
    } else if (rating === 'good') {
      box = Math.min(this.maxBox, box + 1);
    } else if (rating === 'easy') {
      box = Math.min(this.maxBox, box + 2);
    }

    return {
      box,
      lapses,
      reviews: card.reviews + 1,
      nextReviewAt: new Date(now.getTime() + this.intervalsMs[box]),
    };
  }
}
