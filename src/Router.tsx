import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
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
 * TODO: Integrar com Firebase Auth da ETAPA 1
 */
function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps & { requireAdmin?: boolean }) {
  // TODO: Substituir por verificação real do Firebase Auth
  const isAuthenticated = true; // Placeholder
  const userRole = 'admin'; // TODO: Buscar do Firebase Auth

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Role check para rotas admin
  if (requireAdmin && userRole !== 'admin' && userRole !== 'owner') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

/**
 * PublicRoute - HOC para rotas públicas (login, signup)
 * Redireciona para / se já autenticado
 */
function PublicRoute({ children }: ProtectedRouteProps) {
  // TODO: Substituir por verificação real do Firebase Auth
  const isAuthenticated = false; // Placeholder

  if (isAuthenticated) {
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
