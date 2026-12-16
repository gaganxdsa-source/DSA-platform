/** Turns a study-task link ({ type, ref }) from the API into an app route. */
export class PlanLink {
  constructor(link) {
    this.type = link?.type || 'none';
    this.ref = link?.ref || '';
  }

  get isNavigable() {
    return this.type !== 'none';
  }

  get label() {
    const labels = {
      note: 'Read notes',
      problems: 'Open problems',
      problem: 'Open problem',
      quiz: 'Start quiz',
      flashcards: 'Review cards',
      mock: 'Start mock',
      course: 'Open course',
    };
    return labels[this.type] || '';
  }

  get route() {
    const ref = encodeURIComponent(this.ref);
    switch (this.type) {
      case 'note':
        return `/notes/${this.ref}`;
      case 'problems':
        return this.ref ? `/problems?topic=${ref}` : '/problems';
      case 'problem':
        return `/problems/${this.ref}`;
      case 'quiz':
        return this.ref ? `/quiz?topics=${this.ref}` : '/quiz';
      case 'flashcards':
        return this.ref ? `/flashcards?topics=${this.ref}` : '/flashcards';
      case 'mock':
        return '/mock';
      case 'course':
        return '/course';
      default:
        return '/';
    }
  }
}
