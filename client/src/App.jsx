import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useAuthStore, useUIStore, useProjectStore } from './store';
import { projectAPI } from './services/api';
import { Loader2 } from 'lucide-react';


import AppLayout from './components/layout/AppLayout';


const LandingPage = lazy(() => import('./pages/LandingPage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const AuthCallback = lazy(() => import('./pages/auth/AuthCallback'));

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProjectsPage = lazy(() => import('./pages/projects/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/projects/ProjectDetailPage'));
const KanbanBoardPage = lazy(() => import('./pages/projects/KanbanBoardPage'));
const SprintPlannerPage = lazy(() => import('./pages/projects/SprintPlannerPage'));
const TeamPage = lazy(() => import('./pages/projects/ProjectPages').then(m => ({ default: m.TeamPage })));
const AnalyticsPage = lazy(() => import('./pages/projects/ProjectPages').then(m => ({ default: m.AnalyticsPage })));
const AIAssistantPage = lazy(() => import('./pages/projects/ProjectPages').then(m => ({ default: m.AIAssistantPage })));
const DocumentsPage = lazy(() => import('./pages/projects/ProjectPages').then(m => ({ default: m.DocumentsPage })));

const TeamsPage = lazy(() => import('./pages/TeamsPage'));
const WhiteboardFullscreenPage = lazy(() => import('./pages/WhiteboardFullscreenPage'));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PageFallback = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
    <Loader2 size={24} className="animate-spin" style={{ color: 'var(--color-primary)' }} />
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});


const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
};


const ProjectLayout = () => {
  const { projectId } = useParams();
  const { setCurrentProject } = useProjectStore();
  
  const { isLoading } = useQuery({
    queryKey: ['project', projectId],
    queryFn: async () => {
      if (!projectId) return null;
      const res = await projectAPI.getOne(projectId);
      setCurrentProject(res.data.project);
      return res.data.project;
    },
    enabled: !!projectId,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '60vh' }}>
        <Loader2 size={32} style={{ color: '#6366f1', animation: 'spin 1s linear infinite' }} />
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return <Outlet />;
};

export default function App() {
  const { theme } = useUIStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              backdropFilter: 'blur(20px)',
              fontSize: '0.875rem',
              boxShadow: 'var(--shadow-md)',
            },
            success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Suspense fallback={<PageFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />

          <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="teams" element={<TeamsPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:projectId" element={<ProjectLayout />}>
              <Route index element={<ProjectDetailPage />} />
              <Route path="board" element={<KanbanBoardPage />} />
              <Route path="sprints" element={<SprintPlannerPage />} />
              <Route path="team" element={<TeamPage />} />
              <Route path="analytics" element={<AnalyticsPage />} />
              <Route path="ai" element={<AIAssistantPage />} />
              <Route path="docs" element={<DocumentsPage />} />
            </Route>
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          <Route path="/teams/:teamId/whiteboard/fullscreen" element={<ProtectedRoute><WhiteboardFullscreenPage /></ProtectedRoute>} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </Router>
    </QueryClientProvider>
  );
}
