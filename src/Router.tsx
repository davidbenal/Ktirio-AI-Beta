import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthContext } from '@/features/authentication';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';
import AuthLayout from './layouts/AuthLayout';
import AppLayout from './layouts/AppLayout';

// Pages
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import WelcomePage from './pages/WelcomePage';
import GalleryPage from './pages/GalleryPage';
import EditorPage from './pages/EditorPage';
import SettingsPage from './pages/SettingsPage';
import PricingPage from './pages/PricingPage';
import AdminPage from './pages/AdminPage';

/**
 * Router - Configuração de rotas do aplicativo
 *
 * Estrutura:
 * - Rotas públicas: /login, /signup (com AuthLayout)
 * - Rotas protegidas: /, /editor, /settings, /pricing (com AppLayout)
 * - Rota especial: /welcome (sem layout, apenas após signup)
 */

interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * ProtectedRoute - HOC para rotas que requerem autenticação
 */
function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps & { requireAdmin?: boolean }) {
  const { user, loading } = useAuthContext();
  const { user: firestoreUser, loading: firestoreLoading } = useFirebaseUser();

  // Show loading state while checking authentication
  if (loading || firestoreLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-[#717182]">Carregando...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Role check para rotas admin
  if (requireAdmin) {
    const userRole = firestoreUser?.role || 'user';
    if (userRole !== 'admin' && userRole !== 'owner') {
      return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

/**
 * PublicRoute - HOC para rotas públicas (login, signup)
 * Redireciona para / se já autenticado
 */
function PublicRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuthContext();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-[#717182]">Carregando...</p>
        </div>
      </div>
    );
  }

  // Redirect to home if already authenticated
  if (user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rotas Públicas - Auth Layout */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <AuthLayout>
                <LoginPage />
              </AuthLayout>
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <AuthLayout>
                <SignUpPage />
              </AuthLayout>
            </PublicRoute>
          }
        />

        {/* Rota Welcome - Sem layout (fullscreen) */}
        <Route
          path="/welcome"
          element={
            <ProtectedRoute>
              <WelcomePage />
            </ProtectedRoute>
          }
        />

        {/* Rotas Protegidas - App Layout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AppLayout>
                <GalleryPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/editor"
          element={
            <ProtectedRoute>
              <AppLayout>
                <EditorPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <AppLayout>
                <SettingsPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/pricing"
          element={
            <ProtectedRoute>
              <AppLayout>
                <PricingPage />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Rota Admin - Protegida com role check */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin={true}>
              <AdminPage />
            </ProtectedRoute>
          }
        />

        {/* 404 - Redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
