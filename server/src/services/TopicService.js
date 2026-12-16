import { NotFoundError } from '../errors/NotFoundError.js';

/** Revision notes (cheat sheets) grouped by topic. */
export class TopicService {
  constructor(topicRepository, questionRepository, problemRepository, flashcardRepository) {
    this.topicRepository = topicRepository;
    this.questionRepository = questionRepository;
    this.problemRepository = problemRepository;
    this.flashcardRepository = flashcardRepository;
  }

  async list() {
    const [topics, questionCounts, problems, cards] = await Promise.all([
      this.topicRepository.findAllOrdered(),
      this.questionRepository.countByTopic(),
      this.problemRepository.findSummaries(),
      this.flashcardRepository.findAll({}, { select: 'topic' }),
    ]);

    const problemCounts = this.#tally(problems.map((problem) => problem.topic));
    const cardCounts = this.#tally(cards.map((card) => card.topic));

    return topics.map(({ sections, pitfalls, ...rest }) => ({
      ...rest,
      questionCount: questionCounts[rest.slug] || 0,
      problemCount: problemCounts[rest.slug] || 0,
      flashcardCount: cardCounts[rest.slug] || 0,
    }));
  }

  async getBySlug(slug) {
    const topic = await this.topicRepository.findBySlug(slug);
    if (!topic) throw new NotFoundError('Topic');
    const problems = await this.problemRepository.findSummaries({ topic: slug });
    return { ...topic, problems };
  }

  #tally(values) {
    return values.reduce((acc, value) => {
      acc[value] = (acc[value] || 0) + 1;
      return acc;
    }, {});
  }
}
