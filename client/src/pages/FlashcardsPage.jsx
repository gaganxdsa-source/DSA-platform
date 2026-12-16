import { Link } from 'react-router-dom';
import { api } from '../api/index.js';
import { BasePage } from '../components/base/BasePage.jsx';
import { PageHeader } from '../components/common/PageHeader.jsx';
import { Card } from '../components/common/Card.jsx';
import { ProgressBar } from '../components/common/ProgressBar.jsx';
import { FlashcardView } from '../components/flashcards/FlashcardView.jsx';
import { TopicCatalog } from '../models/TopicCatalog.js';
import { navigationService } from '../services/NavigationService.js';

/** Spaced-repetition review: Again / Good / Easy move cards between Leitner boxes. */
export class FlashcardsPage extends BasePage {
  componentDidMount() {
    super.componentDidMount();
    window.addEventListener('keydown', this.onKey);
  }

  onUnmount() {
    window.removeEventListener('keydown', this.onKey);
  }

  async load(studyAll = false) {
    const topics = navigationService.listParam('topics');
    const [cards, stats, catalog] = await Promise.all([
      studyAll ? api.flashcards.all(topics) : api.flashcards.due(topics),
      api.flashcards.stats(),
      TopicCatalog.load(),
    ]);
    this.setState({ queue: studyAll ? this.shuffle(cards) : cards, index: 0, flipped: false, reviewed: 0, stats, catalog, topics, studyAll });
  }

  shuffle(cards) {
    return [...cards].sort(() => Math.random() - 0.5);
  }

  onKey = (event) => {
    if (!this.mounted || this.state.loading || ['TEXTAREA', 'INPUT', 'SELECT'].includes(event.target.tagName)) return;
    const { queue, index, flipped } = this.state;
    if (!queue || index >= queue.length) return;
    if (event.code === 'Space') {
      event.preventDefault();
      this.setState({ flipped: !flipped });
    } else if (flipped && ['1', '2', '3'].includes(event.key)) {
      this.rate({ 1: 'again', 2: 'good', 3: 'easy' }[event.key]);
    }
  };

  rate = async (rating) => {
    const { queue, index, reviewed } = this.state;
    const card = queue[index];
    await this.perform(async () => {
      await api.flashcards.review(card._id, rating);
      // A missed card comes back later in this same session.
      const nextQueue = rating === 'again' ? [...queue, card] : queue;
      this.setState({ queue: nextQueue, index: index + 1, flipped: false, reviewed: reviewed + 1 });
    });
  };

  studyEverything = async () => {
    this.setState({ loading: true });
    await this.perform(() => this.load(true));
    this.setState({ loading: false });
  };

  renderFinished() {
    const { reviewed, stats, studyAll } = this.state;
    return (
      <Card title={reviewed ? 'Session complete' : 'No cards due right now'}>
        <p>
          {reviewed
            ? `You reviewed ${reviewed} card${reviewed === 1 ? '' : 's'}.`
            : 'Every card is scheduled for later. Come back after a few hours, or study everything anyway.'}
        </p>
        <p className="muted">
          {stats.total} cards in total, {stats.mastered} mastered (box 5), {stats.due} due.
        </p>
        <div className="chip-row">
          {!studyAll && (
            <button type="button" className="btn" onClick={this.studyEverything}>
              Study all cards anyway
            </button>
          )}
          <Link className="btn" to="/">
            Back to dashboard
          </Link>
        </div>
      </Card>
    );
  }

  renderContent() {
    const { queue, index, flipped, catalog, reviewed, topics } = this.state;
    const finished = index >= queue.length;
    const card = queue[index];

    return (
      <>
        <PageHeader
          title="Flashcards"
          subtitle={topics.length ? `Topics: ${topics.map((slug) => catalog.titleOf(slug)).join(', ')}` : 'All topics. Space flips the card, then 1 / 2 / 3 rates it.'}
        />
        {this.renderNotice()}
        {finished ? (
          this.renderFinished()
        ) : (
          <>
            <ProgressBar value={reviewed} max={reviewed + (queue.length - index)} tone="primary" label="Session progress" />
            <FlashcardView card={card} flipped={flipped} topicTitle={catalog.titleOf(card.topic)} onFlip={() => this.setState({ flipped: !flipped })} />
            {flipped ? (
              <div className="rating-row">
                <button type="button" className="btn btn-danger" onClick={() => this.rate('again')}>
                  Again (1)
                </button>
                <button type="button" className="btn btn-primary" onClick={() => this.rate('good')}>
                  Good (2)
                </button>
                <button type="button" className="btn btn-success" onClick={() => this.rate('easy')}>
                  Easy (3)
                </button>
              </div>
            ) : (
              <div className="rating-row">
                <button type="button" className="btn" onClick={() => this.setState({ flipped: true })}>
                  Show answer
                </button>
              </div>
            )}
          </>
        )}
      </>
    );
  }
}
