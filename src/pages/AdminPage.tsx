import { useState } from 'react';
import { Dashboard, UsersTable, CouponsManager, TrialLinksManager } from '@/features/admin';
import { UserRole } from '@/types/roles';
import { Users, LayoutDashboard, Ticket, Link } from 'lucide-react';
import { useAuthContext } from '@/features/authentication/components/AuthProvider';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';

/**
 * AdminPage - Painel administrativo
 * Acesso restrito a usuários com role admin
 */
export default function AdminPage() {
  const { user } = useAuthContext();
  const { user: firestoreUser, loading } = useFirebaseUser();

  const userRole: UserRole = (firestoreUser?.role as UserRole) || 'user';
  const userEmail = user?.email || '';

  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'coupons' | 'trials'>('dashboard');

  // Show loading state while fetching user data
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

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'Usuários', icon: Users },
    { id: 'coupons', label: 'Cupons', icon: Ticket },
    { id: 'trials', label: 'Links de Trial', icon: Link },
  ] as const;

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-white border-b border-[#ECECF0]">
        <div className="p-6">
          <h1 className="text-3xl font-bold text-[#030213]">Painel Admin</h1>
          <p className="text-[#717182] mt-1">Gerenciamento e métricas do sistema</p>
        </div>

        {/* Tabs */}
        <div className="px-6">
          <div className="flex gap-2 border-b border-[#ECECF0]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-3 border-b-2 transition-colors
                    ${
                      activeTab === tab.id
                        ? 'border-purple-600 text-purple-600'
                        : 'border-transparent text-[#717182] hover:text-[#030213]'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'dashboard' && <Dashboard userRole={userRole} />}
        {activeTab === 'users' && <UsersTable userRole={userRole} userEmail={userEmail} />}
        {activeTab === 'coupons' && <CouponsManager />}
        {activeTab === 'trials' && <TrialLinksManager />}
      </div>
    </div>
  );
}
