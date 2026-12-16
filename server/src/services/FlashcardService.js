import { NotFoundError } from '../errors/NotFoundError.js';
import { Validator } from '../utils/Validator.js';

const RATINGS = ['again', 'good', 'easy'];
const FRESH = { box: 1, nextReviewAt: new Date(0), reviews: 0, lapses: 0 };

/** Spaced-repetition flashcards. The cards are shared; each user has their own schedule for them. */
export class FlashcardService {
  constructor(flashcardRepository, stateRepository, scheduler) {
    this.flashcardRepository = flashcardRepository;
    this.stateRepository = stateRepository;
    this.scheduler = scheduler;
  }

  /** Every card (optionally of some topics) with the signed-in user's schedule laid over it. */
  async #cardsWithState(topics = []) {
    const filter = topics.length ? { topic: { $in: topics } } : {};
    const [cards, states] = await Promise.all([
      this.flashcardRepository.findAll(filter, { sort: { topic: 1 } }),
      this.stateRepository.findAll(),
    ]);
    const stateByKey = new Map(states.map((state) => [state.cardKey, state]));
    return cards.map((card) => {
      const state = stateByKey.get(card.key);
      return { ...card, ...FRESH, ...(state ? { box: state.box, nextReviewAt: state.nextReviewAt, reviews: state.reviews, lapses: state.lapses } : {}) };
    });
  }

  async listDue({ topics = [], limit }) {
    const now = new Date();
    const due = (await this.#cardsWithState(topics))
      .filter((card) => new Date(card.nextReviewAt) <= now)
      .sort((a, b) => a.box - b.box || new Date(a.nextReviewAt) - new Date(b.nextReviewAt));
    const size = Validator.boundedInt(limit, { min: 1, max: 200, fallback: 30 });
    return due.slice(0, size);
  }

  listAll(topics = []) {
    return this.#cardsWithState(topics);
  }

  async review(id, rating) {
    Validator.objectId(id, 'flashcard id');
    Validator.oneOf(rating, RATINGS, 'rating');

    const card = await this.flashcardRepository.findById(id);
    if (!card) throw new NotFoundError('Flashcard');

    const current = (await this.stateRepository.findOne({ cardKey: card.key })) || FRESH;
    const next = this.scheduler.nextState(current, rating);
    await this.stateRepository.upsert(card.key, next);
    return { ...card, ...next };
  }

  async stats() {
    const cards = await this.#cardsWithState();
    const now = new Date();
    const boxes = {};
    cards.forEach((card) => {
      boxes[card.box] = (boxes[card.box] || 0) + 1;
    });
    return { total: cards.length, due: cards.filter((card) => new Date(card.nextReviewAt) <= now).length, mastered: boxes[5] || 0, boxes };
  }
}
