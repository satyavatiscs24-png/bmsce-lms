import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { LandingPage, LoginPage } from './pages/LandingAndAuth';
import { DashboardPage } from './pages/DashboardPage';
import { NotificationsPage, ProfilePage } from './pages/NotificationsAndProfile';
import { AssignmentsPage, CoursesPage, JoinCoursePage, JoinSessionPage, QuizzesPage } from './pages/AcademicPages';
import { CourseWorkspacePage } from './pages/CourseWorkspacePage';
import { LessonPlayerPage, QuizReviewPage } from './pages/LessonAndQuizPages';
import { ProblemDetailPage, ProblemsListPage, ProblemSolvePage, SubmissionDetailPage } from './pages/ProblemsPages';
import {
  CodingAnalyticsPage,
  ContestDetailPage,
  ContestsPage,
  InterviewsPage,
  LeaderboardPage,
  MySubmissionsPage,
  SkillAnalyticsPage,
} from './pages/CompetitivePages';
import { ContestExamPage } from './pages/ContestExamPage';
import {
  AptitudeProfilePage,
  CareerStudioPage,
  CollaboratoryApplicationsPage,
  CollaboratoryDetailPage,
  CollaboratoryPage,
  CompanyPackDetailPage,
  CompanyPrepPage,
  CompetencyGraphPage,
  MyProjectsPage,
  MyPrsPage,
  PsychometricProfilePage,
} from './pages/CareerPages';
import {
  AppArenaPage,
  CodingArenaPage,
  DesignRoundPage,
  IrsOverviewPage,
  SecurityAiPage,
  SpecStudioPage,
  VerificationLabPage,
} from './pages/ReadinessPages';

function Authed({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />

          <Route path="/dashboard" element={<Authed><DashboardPage /></Authed>} />
          <Route path="/notifications" element={<Authed><NotificationsPage /></Authed>} />
          <Route path="/profile" element={<Authed><ProfilePage /></Authed>} />

          <Route path="/courses" element={<Authed><CoursesPage /></Authed>} />
          <Route path="/join" element={<Authed><JoinCoursePage /></Authed>} />
          <Route path="/assignments" element={<Authed><AssignmentsPage /></Authed>} />
          <Route path="/quizzes" element={<Authed><QuizzesPage /></Authed>} />
          <Route path="/sessions/join" element={<Authed><JoinSessionPage /></Authed>} />

          <Route path="/courses/:slug" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/lessons" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/assignments" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/competitive" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/quiz" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/grades" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/course-plan" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/aat" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/aat/proposal" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/problems" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/sessions" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/attendance" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/discussions" element={<Authed><CourseWorkspacePage /></Authed>} />
          <Route path="/courses/:slug/announcements" element={<Authed><CourseWorkspacePage /></Authed>} />

          <Route path="/courses/:slug/lessons/:lessonId" element={<Authed><LessonPlayerPage /></Authed>} />
          <Route path="/courses/:slug/quiz/:quizId/review/:attemptId" element={<Authed><QuizReviewPage /></Authed>} />

          <Route path="/problems" element={<Authed><ProblemsListPage /></Authed>} />
          <Route path="/problems/:slug" element={<Authed><ProblemDetailPage /></Authed>} />
          <Route path="/problems/:slug/solve" element={<Authed><ProblemSolvePage /></Authed>} />
          <Route path="/problems/:slug/submissions/:submissionId" element={<Authed><SubmissionDetailPage /></Authed>} />

          <Route path="/contests" element={<Authed><ContestsPage /></Authed>} />
          <Route path="/contests/:id" element={<Authed><ContestDetailPage /></Authed>} />
          <Route path="/contests/:id/exam" element={<Authed><ContestExamPage /></Authed>} />
          <Route path="/my-submissions" element={<Authed><MySubmissionsPage /></Authed>} />
          <Route path="/leaderboard" element={<Authed><LeaderboardPage /></Authed>} />
          <Route path="/analytics" element={<Authed><SkillAnalyticsPage /></Authed>} />
          <Route path="/analytics/coding" element={<Authed><CodingAnalyticsPage /></Authed>} />
          <Route path="/interviews" element={<Authed><InterviewsPage /></Authed>} />

          <Route path="/my-prs" element={<Authed><MyPrsPage /></Authed>} />
          <Route path="/placement/me/competency" element={<Authed><CompetencyGraphPage /></Authed>} />
          <Route path="/career-studio" element={<Authed><CareerStudioPage /></Authed>} />
          <Route path="/my-prs/blueprint" element={<Authed><CareerStudioPage /></Authed>} />
          <Route path="/placement/me/psychometric" element={<Authed><PsychometricProfilePage /></Authed>} />
          <Route path="/placement/me/psychometric/print" element={<Authed><PsychometricProfilePage /></Authed>} />
          <Route path="/placement/me/aptitude" element={<Authed><AptitudeProfilePage /></Authed>} />
          <Route path="/my-prs/projects" element={<Authed><MyProjectsPage /></Authed>} />
          <Route path="/placement/company-prep" element={<Authed><CompanyPrepPage /></Authed>} />
          <Route path="/placement/company-prep/:packId" element={<Authed><CompanyPackDetailPage /></Authed>} />
          <Route path="/placement/collaboratory" element={<Authed><CollaboratoryPage /></Authed>} />
          <Route path="/placement/collaboratory/me" element={<Authed><CollaboratoryApplicationsPage /></Authed>} />
          <Route path="/placement/collaboratory/:slug" element={<Authed><CollaboratoryDetailPage /></Authed>} />

          <Route path="/placement/me/irs" element={<Authed><IrsOverviewPage /></Authed>} />
          <Route path="/placement/me/irs/verification" element={<Authed><VerificationLabPage /></Authed>} />
          <Route path="/placement/me/irs/arena" element={<Authed><CodingArenaPage /></Authed>} />
          <Route path="/placement/me/irs/app-arena" element={<Authed><AppArenaPage /></Authed>} />
          <Route path="/placement/me/irs/spec" element={<Authed><SpecStudioPage /></Authed>} />
          <Route path="/placement/me/irs/design" element={<Authed><DesignRoundPage /></Authed>} />
          <Route path="/placement/me/irs/security" element={<Authed><SecurityAiPage /></Authed>} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
