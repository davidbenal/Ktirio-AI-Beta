import { UserRole } from '@/types/roles';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import type { AdminUser } from '../types';

interface UsersTableProps {
  userRole: UserRole;
  userEmail: string;
}

// Mock users data
const mockUsers: AdminUser[] = [
  {
    id: '1',
    email: 'joao.silva@exemplo.com',
    name: 'João Silva',
    plan: 'professional',
    credits: 245,
    createdAt: new Date('2024-01-15'),
    lastAccess: new Date('2024-04-07'),
    status: 'active',
    totalImagesGenerated: 1240,
    totalCreditsUsed: 3520,
  },
  {
    id: '2',
    email: 'maria.santos@exemplo.com',
    name: 'Maria Santos',
    plan: 'starter',
    credits: 89,
    createdAt: new Date('2024-02-20'),
    lastAccess: new Date('2024-04-06'),
    status: 'active',
    totalImagesGenerated: 345,
    totalCreditsUsed: 892,
  },
  {
    id: '3',
    email: 'pedro.costa@exemplo.com',
    name: 'Pedro Costa',
    plan: 'free',
    credits: 10,
    createdAt: new Date('2024-03-10'),
    lastAccess: new Date('2024-04-05'),
    status: 'active',
    totalImagesGenerated: 45,
    totalCreditsUsed: 120,
  },
];

/**
 * UsersTable - Gerenciamento de usuários
 * Lista e gerencia todos os usuários do sistema
 */
export default function UsersTable({ userRole, userEmail }: UsersTableProps) {
  const getPlanBadgeColor = (plan: string) => {
    switch (plan) {
      case 'professional':
        return 'bg-purple-100 text-purple-700';
      case 'starter':
        return 'bg-blue-100 text-blue-700';
      case 'free':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700';
      case 'suspended':
        return 'bg-red-100 text-red-700';
      case 'inactive':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#030213]">Usuários</h2>
          <p className="text-[#717182] mt-1">{mockUsers.length} usuários cadastrados</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#717182]" />
        <Input
          placeholder="Buscar por nome ou email..."
          className="pl-10"
        />
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-[#ECECF0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#FAFAFA]">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Usuário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Plano
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Créditos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Imagens
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-[#717182] uppercase tracking-wider">
                  Cadastro
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECECF0]">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-[#FAFAFA] transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-medium text-[#030213]">{user.name}</p>
                      <p className="text-xs text-[#717182]">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getPlanBadgeColor(user.plan)}>
                      {user.plan}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#030213]">{user.credits}</p>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getStatusBadgeColor(user.status)}>
                      {user.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#030213]">{user.totalImagesGenerated}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-[#717182]">
                      {user.createdAt.toLocaleDateString('pt-BR')}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          📊 <strong>Nota:</strong> Tabela simplificada para demonstração.
          Funcionalidades completas (editar, suspender, deletar) serão implementadas em versão futura.
        </p>
      </div>
    </div>
  );
}
