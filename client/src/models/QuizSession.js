/** One quiz in progress: which question, what was answered, how long it took. */
export class QuizSession {
  constructor(questions, { mode, secondsPerQuestion = 90 }) {
    this.questions = questions;
    this.mode = mode;
    this.index = 0;
    this.answers = new Map();
    this.feedback = new Map();
    this.timeSpentMs = new Map();
    this.startedAt = Date.now();
    this.questionShownAt = Date.now();
    this.timeLimitSec = mode === 'timed' ? questions.length * secondsPerQuestion : null;
  }

  get current() {
    return this.questions[this.index];
  }

  get total() {
    return this.questions.length;
  }

  get isLast() {
    return this.index === this.total - 1;
  }

  get answeredCount() {
    return this.answers.size;
  }

  get elapsedSec() {
    return Math.floor((Date.now() - this.startedAt) / 1000);
  }

  get remainingSec() {
    return this.timeLimitSec === null ? null : Math.max(0, this.timeLimitSec - this.elapsedSec);
  }

  selectedFor(question) {
    return this.answers.get(question.id) ?? null;
  }

  feedbackFor(question) {
    return this.feedback.get(question.id) ?? null;
  }

  isLocked(question) {
    return this.mode === 'practice' && this.feedback.has(question.id);
  }

  select(question, optionIndex) {
    if (this.isLocked(question)) return;
    this.answers.set(question.id, optionIndex);
  }

  storeFeedback(question, feedback) {
    this.feedback.set(question.id, feedback);
  }

  #recordTime() {
    const question = this.current;
    const previous = this.timeSpentMs.get(question.id) || 0;
    this.timeSpentMs.set(question.id, previous + (Date.now() - this.questionShownAt));
    this.questionShownAt = Date.now();
  }

  goTo(index) {
    this.#recordTime();
    this.index = Math.min(this.total - 1, Math.max(0, index));
  }

  next() {
    this.goTo(this.index + 1);
  }

  previous() {
    this.goTo(this.index - 1);
  }

  toSubmission() {
    this.#recordTime();
    return {
      mode: this.mode,
      durationSec: this.elapsedSec,
      answers: this.questions.map((question) => ({
        questionId: question.id,
        selectedIndex: this.answers.get(question.id) ?? null,
        timeMs: this.timeSpentMs.get(question.id) || 0,
      })),
    };
  }
}
