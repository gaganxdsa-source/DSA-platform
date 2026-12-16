import { HttpClient } from './HttpClient.js';
import { DashboardApi } from './DashboardApi.js';
import { TopicApi } from './TopicApi.js';
import { ProblemApi } from './ProblemApi.js';
import { QuizApi } from './QuizApi.js';
import { FlashcardApi } from './FlashcardApi.js';
import { MockApi } from './MockApi.js';
import { PlanApi } from './PlanApi.js';
import { LessonApi } from './LessonApi.js';
import { PathApi } from './PathApi.js';
import { CodeApi } from './CodeApi.js';
import { AuthApi } from './AuthApi.js';
import { MediaApi } from './MediaApi.js';

/** Client-side composition root: one shared HttpClient, one API object per feature. */
class ApiGateway {
  constructor(http) {
    this.dashboard = new DashboardApi(http);
    this.topics = new TopicApi(http);
    this.problems = new ProblemApi(http);
    this.quizzes = new QuizApi(http);
    this.flashcards = new FlashcardApi(http);
    this.mocks = new MockApi(http);
    this.plan = new PlanApi(http);
    this.lessons = new LessonApi(http);
    this.path = new PathApi(http);
    this.code = new CodeApi(http);
    this.media = new MediaApi(http);
    this.auth = new AuthApi(http);
  }
}

export const api = new ApiGateway(new HttpClient());
