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
      { path: 'revision', element: <RevisionPage /> },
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
      { path: 'course', element: <CoursePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

navigationService.attach(router);
