import { createBrowserRouter, Navigate } from 'react-router-dom';
import { navigationService } from './services/NavigationService.js';
import { AppLayout } from './components/layout/AppLayout.jsx';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { BookmarksPage } from './pages/BookmarksPage.jsx';
import { ScreenshotsPage } from './pages/ScreenshotsPage.jsx';
import { NotesPage } from './pages/NotesPage.jsx';
import { NoteDetailPage } from './pages/NoteDetailPage.jsx';
import { ProblemsPage } from './pages/ProblemsPage.jsx';
import { ProblemDetailPage } from './pages/ProblemDetailPage.jsx';
import { QuizPage } from './pages/QuizPage.jsx';
import { FlashcardsPage } from './pages/FlashcardsPage.jsx';
import { MockExamPage } from './pages/MockExamPage.jsx';
import { CoursePage } from './pages/CoursePage.jsx';
import { PathPage } from './pages/PathPage.jsx';
import { StepPage } from './pages/StepPage.jsx';
import { RevisionPage } from './pages/RevisionPage.jsx';
import { DsaTopicsPage } from './pages/DsaTopicsPage.jsx';
import { TrackPage } from './pages/TrackPage.jsx';
import { SectionPage } from './pages/SectionPage.jsx';
import { AuthPage } from './pages/AuthPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export const router = createBrowserRouter([
  { path: '/login', element: <AuthPage key="login" mode="login" /> },
  { path: '/register', element: <AuthPage key="register" mode="register" /> },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'path', element: <PathPage /> },
      { path: 'path/:slug', element: <StepPage key="master-step" /> },
      { path: 'dsa', element: <DsaTopicsPage /> },
      { path: 'revision', element: <RevisionPage key="dsa-revision" scope="dsa" /> },
      { path: 'system-design/revision', element: <RevisionPage key="sd-revision" scope="sysdesign" /> },
      { path: 'system-design/course', element: <CoursePage key="sd-course" scope="sysdesign" /> },
      { path: 'full-stack/revision', element: <RevisionPage key="fs-revision" scope="fullstack" /> },
      { path: 'full-stack/course', element: <CoursePage key="fs-course" scope="fullstack" /> },
      { path: 'linux/revision', element: <RevisionPage key="lx-revision" scope="linux" /> },
      { path: 'linux/course', element: <CoursePage key="lx-course" scope="linux" /> },
      { path: 'sql/revision', element: <RevisionPage key="sql-revision" scope="sql" /> },
      { path: 'sql/course', element: <CoursePage key="sql-course" scope="sql" /> },
      { path: 'ai-work/revision', element: <RevisionPage key="aiwork-revision" scope="aiwork" /> },
      { path: 'ai-work/course', element: <CoursePage key="aiwork-course" scope="aiwork" /> },
      { path: 'aws/revision', element: <RevisionPage key="aws-revision" scope="aws" /> },
      { path: 'aws/course', element: <CoursePage key="aws-course" scope="aws" /> },
      { path: 'on-the-job/revision', element: <RevisionPage key="onjob-revision" scope="onjob" /> },
      { path: 'on-the-job/course', element: <CoursePage key="onjob-course" scope="onjob" /> },
      { path: 'topics', element: <Navigate to="/dsa" replace /> },
      { path: 'topics/:track', element: <TrackPage /> },
      { path: 'topics/:track/:slug/:part', element: <SectionPage /> },
      { path: 'topics/:track/:slug', element: <StepPage key="topic-step" /> },
      { path: 'bookmarks', element: <BookmarksPage /> },
      { path: 'screenshots', element: <ScreenshotsPage /> },
      { path: 'notes', element: <NotesPage /> },
      { path: 'notes/:slug', element: <NoteDetailPage /> },
      { path: 'problems', element: <ProblemsPage /> },
      { path: 'problems/:slug', element: <ProblemDetailPage /> },
      { path: 'quiz', element: <QuizPage /> },
      { path: 'flashcards', element: <FlashcardsPage /> },
      { path: 'mock', element: <MockExamPage /> },
      { path: 'course', element: <CoursePage key="dsa-course" scope="dsa" /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

navigationService.attach(router);
