/** Assembles the home screen by asking each feature service for its own summary. */
export class DashboardService {
  constructor({ problemService, quizService, flashcardService, lessonService, pathService, mockService, topicRepository }) {
    this.problemService = problemService;
    this.quizService = quizService;
    this.flashcardService = flashcardService;
    this.lessonService = lessonService;
    this.pathService = pathService;
    this.mockService = mockService;
    this.topicRepository = topicRepository;
  }

  async build() {
    const [problems, topicStats, weak, flashcards, lessons, mocks, topics, path] = await Promise.all([
      this.problemService.solvedBreakdown(),
      this.quizService.topicStats(),
      this.quizService.weakTopics(),
      this.flashcardService.stats(),
      this.lessonService.summary(),
      this.mockService.history(3),
      this.topicRepository.findAll({}, { select: 'slug title priority group' }),
      this.pathService.summary(),
    ]);

    const titles = Object.fromEntries(topics.map((topic) => [topic.slug, topic.title]));
    const label = (row) => ({ ...row, title: titles[row.topic] || row.topic });

    const answered = topicStats.reduce((sum, row) => sum + row.answered, 0);
    const correct = topicStats.reduce((sum, row) => sum + row.correct, 0);

    return {
      problems,
      quiz: { answered, correct, accuracy: answered ? correct / answered : 0, weakTopics: weak.map(label) },
      flashcards,
      lessons,
      path,
      mocks,
    };
  }
}
