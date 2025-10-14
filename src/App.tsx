import Router from './Router';
import { ToastProvider } from '@/components/ToastProvider';

/**
 * App - Shell principal do aplicativo
 *
 * Responsabilidades:
 * - Configurar providers globais (Toast, Auth, etc.)
 * - Renderizar Router
 *
 * NOTA: Toda lógica de roteamento está em Router.tsx
 * NOTA: Layouts estão em src/layouts/
 * NOTA: Pages estão em src/pages/
 */
function App() {
  return (
    <ToastProvider>
      <Router />
    </ToastProvider>
  );
}

export default App;
