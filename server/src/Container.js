import { TopicRepository } from './repositories/TopicRepository.js';
import { QuestionRepository } from './repositories/QuestionRepository.js';
import { FlashcardRepository } from './repositories/FlashcardRepository.js';
import { CodingProblemRepository } from './repositories/CodingProblemRepository.js';
import { QuizAttemptRepository } from './repositories/QuizAttemptRepository.js';
import { MockSessionRepository } from './repositories/MockSessionRepository.js';
import { LessonRepository } from './repositories/LessonRepository.js';
import { ProgressRepository } from './repositories/ProgressRepository.js';
import { FlashcardStateRepository } from './repositories/FlashcardStateRepository.js';
import { UserRepository } from './repositories/UserRepository.js';
import { LearningStepRepository } from './repositories/LearningStepRepository.js';

import { ProgressService } from './services/ProgressService.js';
import { TopicService } from './services/TopicService.js';
import { QuizGrader } from './services/QuizGrader.js';
import { QuizService } from './services/QuizService.js';
import { LeitnerScheduler } from './services/LeitnerScheduler.js';
import { FlashcardService } from './services/FlashcardService.js';
import { CodingProblemService } from './services/CodingProblemService.js';
import { MockExamService } from './services/MockExamService.js';
import { BookmarkRepository } from './repositories/BookmarkRepository.js';
import { BookmarkService } from './services/BookmarkService.js';
import { ScreenshotRepository } from './repositories/ScreenshotRepository.js';
import { ScreenshotService } from './services/ScreenshotService.js';
import { ScreenshotController } from './controllers/ScreenshotController.js';
import { BookmarkController } from './controllers/BookmarkController.js';
import { LessonService } from './services/LessonService.js';
import { DashboardService } from './services/DashboardService.js';
import { CodeRunnerService } from './services/CodeRunnerService.js';
import { JudgeService } from './services/JudgeService.js';
import { MediaService } from './services/MediaService.js';
import { PathService } from './services/PathService.js';
import { ChallengeBuilder } from './services/ChallengeBuilder.js';
import { PasswordHasher } from './services/PasswordHasher.js';
import { TokenService } from './services/TokenService.js';
import { AuthService } from './services/AuthService.js';
import { LegacyDataClaimer } from './services/LegacyDataClaimer.js';
import { SeedService } from './services/SeedService.js';

import { Authenticator } from './middlewares/Authenticator.js';
import { AuthController } from './controllers/AuthController.js';
import { DashboardController } from './controllers/DashboardController.js';
import { TopicController } from './controllers/TopicController.js';
import { CodingProblemController } from './controllers/CodingProblemController.js';
import { QuizController } from './controllers/QuizController.js';
import { FlashcardController } from './controllers/FlashcardController.js';
import { MockExamController } from './controllers/MockExamController.js';
import { LessonController } from './controllers/LessonController.js';
import { CodeController } from './controllers/CodeController.js';
import { MediaController } from './controllers/MediaController.js';
import { PathController } from './controllers/PathController.js';

/**
 * Composition root: the only place that knows which concrete class
 * gets injected where. Everything else just receives its collaborators.
 */
export class Container {
  constructor(config, logger) {
    this.config = config;
    this.logger = logger;
    this.#buildRepositories();
    this.#buildServices();
    this.#buildControllers();
  }

  #buildRepositories() {
    this.topicRepository = new TopicRepository();
    this.questionRepository = new QuestionRepository();
    this.flashcardRepository = new FlashcardRepository();
    this.problemRepository = new CodingProblemRepository();
    this.attemptRepository = new QuizAttemptRepository();
    this.mockRepository = new MockSessionRepository();
    this.lessonRepository = new LessonRepository();
    this.progressRepository = new ProgressRepository();
    this.stepRepository = new LearningStepRepository();
    this.flashcardStateRepository = new FlashcardStateRepository();
    this.userRepository = new UserRepository();
  }

  #buildServices() {
    this.tokens = new TokenService(this.config.jwtSecret, this.config.sessionDays);
    this.authenticator = new Authenticator(this.tokens, this.userRepository);
    this.authService = new AuthService({
      userRepository: this.userRepository,
      hasher: new PasswordHasher(),
      allowSignup: this.config.allowSignup,
      tokens: this.tokens,
      legacyOwners: new LegacyDataClaimer({
        progressRepository: this.progressRepository,
        attemptRepository: this.attemptRepository,
        mockRepository: this.mockRepository,
        flashcardRepository: this.flashcardRepository,
        flashcardStateRepository: this.flashcardStateRepository,
      }),
    });
    this.progressService = new ProgressService(this.progressRepository);

    this.topicService = new TopicService(
      this.topicRepository,
      this.questionRepository,
      this.problemRepository,
      this.flashcardRepository,
    );
    this.quizService = new QuizService(this.questionRepository, this.attemptRepository, new QuizGrader());
    this.flashcardService = new FlashcardService(this.flashcardRepository, this.flashcardStateRepository, new LeitnerScheduler());
    this.problemService = new CodingProblemService(this.problemRepository, this.progressService);
    this.mockService = new MockExamService(this.mockRepository, this.problemRepository, this.progressService);
    this.bookmarkService = new BookmarkService(new BookmarkRepository());
    this.screenshotService = new ScreenshotService(new ScreenshotRepository(), this.lessonRepository);
    this.lessonService = new LessonService(this.lessonRepository, this.progressService);

    this.codeRunner = new CodeRunnerService();
    this.judgeService = new JudgeService(this.problemRepository, this.codeRunner, this.progressService);
    this.mediaService = new MediaService(this.lessonRepository, this.config.courseDir, this.config.mediaCacheDir, { 'System Design': this.config.systemDesignDir, 'Full Stack': this.config.fullStackDir, Linux: this.config.linuxDir, 'DBMS and SQL': this.config.sqlDir, 'AI at Work': this.config.aiWorkDir, 'Ticket to Merge': this.config.ticketDir, AWS: this.config.awsDir });
    this.pathService = new PathService(this.stepRepository, this.problemRepository, this.lessonRepository, this.progressService);

    this.dashboardService = new DashboardService({
      problemService: this.problemService,
      quizService: this.quizService,
      flashcardService: this.flashcardService,
      lessonService: this.lessonService,
      pathService: this.pathService,
      mockService: this.mockService,
      topicRepository: this.topicRepository,
    });

    this.seedService = new SeedService({
      topicRepository: this.topicRepository,
      questionRepository: this.questionRepository,
      flashcardRepository: this.flashcardRepository,
      problemRepository: this.problemRepository,
      lessonRepository: this.lessonRepository,
      progressRepository: this.progressRepository,
      stepRepository: this.stepRepository,
      challengeBuilder: new ChallengeBuilder(this.codeRunner),
      attemptRepository: this.attemptRepository,
      mockRepository: this.mockRepository,
      logger: this.logger,
    });
  }

  #buildControllers() {
    this.authController = new AuthController(this.authService, this.authenticator, this.tokens, this.config.secureCookies);
    this.dashboardController = new DashboardController(this.dashboardService);
    this.topicController = new TopicController(this.topicService);
    this.problemController = new CodingProblemController(this.problemService);
    this.quizController = new QuizController(this.quizService);
    this.flashcardController = new FlashcardController(this.flashcardService);
    this.mockController = new MockExamController(this.mockService);
    this.screenshotController = new ScreenshotController(this.screenshotService);
    this.bookmarkController = new BookmarkController(this.bookmarkService);
    this.lessonController = new LessonController(this.lessonService);
    this.codeController = new CodeController(this.codeRunner, this.judgeService);
    this.mediaController = new MediaController(this.mediaService);
    this.pathController = new PathController(this.pathService);
  }
}
