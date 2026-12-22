import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { AuthRoute } from './AuthRoute.js';
import { DashboardRoute } from './DashboardRoute.js';
import { TopicRoute } from './TopicRoute.js';
import { CodingProblemRoute } from './CodingProblemRoute.js';
import { QuizRoute } from './QuizRoute.js';
import { FlashcardRoute } from './FlashcardRoute.js';
import { MockExamRoute } from './MockExamRoute.js';
import { BookmarkRoute } from './BookmarkRoute.js';
import { ScreenshotRoute } from './ScreenshotRoute.js';
import { LessonRoute } from './LessonRoute.js';
import { CodeRoute } from './CodeRoute.js';
import { MediaRoute } from './MediaRoute.js';
import { PathRoute } from './PathRoute.js';

/** Mounts every feature route under /api. */
export class ApiRouter {
  constructor(container) {
    this.container = container;
    this.router = Router();
    this.mount();
  }

  mount() {
    const { container, router } = this;
    // Running code is the costliest thing a user can ask the server to do, so it is rate limited.
    const codeLimiter = rateLimit({
      windowMs: 60 * 1000,
      limit: container.config.codeRunsPerMinute,
      keyGenerator: (req) => req.user?.id || req.ip,
      validate: { keyGeneratorIpFallback: false },
      message: { success: false, message: 'You are running code too fast. Wait a moment and try again.' },
    });
    router.get('/health', (req, res) => res.json({ success: true, data: { status: 'ok' } }));
    router.use('/auth', new AuthRoute(container.authController).router);
    // Everything below needs a signed-in user, and runs on that user's behalf.
    router.use(container.authenticator.required());
    router.use('/dashboard', new DashboardRoute(container.dashboardController).router);
    router.use('/topics', new TopicRoute(container.topicController).router);
    router.use('/problems', new CodingProblemRoute(container.problemController).router);
    router.use('/quizzes', new QuizRoute(container.quizController).router);
    router.use('/flashcards', new FlashcardRoute(container.flashcardController).router);
    router.use('/mocks', new MockExamRoute(container.mockController).router);
    router.use('/bookmarks', new BookmarkRoute(container.bookmarkController).router);
    router.use('/screenshots', new ScreenshotRoute(container.screenshotController).router);
    router.use('/lessons', new LessonRoute(container.lessonController).router);
    if (container.config.codeRunnerEnabled) {
      router.use('/code', codeLimiter, new CodeRoute(container.codeController).router);
    } else {
      router.use('/code', (req, res) => res.status(503).json({ success: false, message: 'Running code is switched off on this server.' }));
    }
    router.use('/media', new MediaRoute(container.mediaController).router);
    router.use('/path', new PathRoute(container.pathController).router);
  }
}
