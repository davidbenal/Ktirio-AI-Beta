import { useState } from 'react';
import { Users, TrendingUp, Image, DollarSign, Activity, Zap } from 'lucide-react';
import { UserRole, canViewFinancials } from '@/types/roles';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { DateRange, DashboardMetrics } from '../types';

interface DashboardProps {
  userRole: UserRole;
}

// Mock data - Em produção, virá do Firestore
const mockMetrics: DashboardMetrics = {
  totalUsers: 1247,
  activeUsers: 892,
  newUsersLast7Days: 47,
  totalCreditsUsed: 125430,
  totalImagesGenerated: 8562,
  totalRevenue: 28450.00,
  mrr: 12300.00,
  conversionRate: 18.5,
  planDistribution: {
    free: 724,
    starter: 312,
    professional: 189,
    trial: 22,
  }
};

/**
 * Admin Dashboard
 * Overview de métricas principais do sistema
 * - Usuários totais e ativos
 * - Imagens geradas e créditos usados
 * - Revenue e MRR (apenas para admins com permissão)
 * - Filtros por período
 */
export default function Dashboard({ userRole }: DashboardProps) {
  const showFinancials = canViewFinancials(userRole);
  const [dateRange, setDateRange] = useState<DateRange>('30days');
  const [isUpdating, setIsUpdating] = useState(false);

  const handleFilterChange = (callback: () => void) => {
    setIsUpdating(true);
    callback();
    setTimeout(() => setIsUpdating(false), 300);
  };

  const getFilteredMetrics = () => {
    const multiplier = dateRange === 'today' ? 0.05 :
                       dateRange === '7days' ? 0.2 :
                       dateRange === '30days' ? 1 :
                       dateRange === '90days' ? 2.5 :
                       dateRange === 'year' ? 10 : 15;

    return {
      ...mockMetrics,
      totalCreditsUsed: Math.floor(mockMetrics.totalCreditsUsed * multiplier),
      totalImagesGenerated: Math.floor(mockMetrics.totalImagesGenerated * multiplier),
      newUsersLast7Days: Math.floor(mockMetrics.newUsersLast7Days * (multiplier / 2)),
    };
  };

  const filteredMetrics = getFilteredMetrics();

  const getDateRangeLabel = () => {
    switch (dateRange) {
      case 'today': return 'Hoje';
      case '7days': return 'Últimos 7 dias';
      case '30days': return 'Últimos 30 dias';
      case '90days': return 'Últimos 90 dias';
      case 'year': return 'Último ano';
      case 'all': return 'Todo o período';
      default: return 'Últimos 30 dias';
    }
  };

  const MetricCard = ({ icon: Icon, label, value, subValue, trend, className = '' }: {
    icon: typeof Users;
    label: string;
    value: string | number;
    subValue?: string;
    trend?: 'up' | 'down';
    className?: string;
  }) => (
    <div className={`bg-white rounded-2xl border border-[#ECECF0] p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${
            trend === 'up' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
          }`}>
            <TrendingUp className={`w-3 h-3 ${trend === 'down' ? 'rotate-180' : ''}`} />
            <span className="text-xs">
              {trend === 'up' ? '+' : '-'}12%
            </span>
          </div>
        )}
      </div>
      <div>
        <p className="text-[#717182] text-sm mb-1">{label}</p>
        <h3 className="text-[#030213] text-3xl font-bold mb-0">{value}</h3>
        {subValue && (
          <p className="text-[#717182] text-xs mt-1">{subValue}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#030213]">Dashboard</h1>
          <p className="text-[#717182] mt-1">Visão geral do sistema</p>
        </div>

        {/* Date Range Filter */}
        <div className="w-48">
          <Select
            value={dateRange}
            onValueChange={(value) => handleFilterChange(() => setDateRange(value as DateRange))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hoje</SelectItem>
              <SelectItem value="7days">Últimos 7 dias</SelectItem>
              <SelectItem value="30days">Últimos 30 dias</SelectItem>
              <SelectItem value="90days">Últimos 90 dias</SelectItem>
              <SelectItem value="year">Último ano</SelectItem>
              <SelectItem value="all">Todo o período</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 transition-opacity duration-300 ${
        isUpdating ? 'opacity-50' : 'opacity-100'
      }`}>
        <MetricCard
          icon={Users}
          label="Total de Usuários"
          value={mockMetrics.totalUsers.toLocaleString()}
          subValue={`${mockMetrics.activeUsers} ativos`}
          trend="up"
        />

        <MetricCard
          icon={Activity}
          label={`Novos Usuários (${getDateRangeLabel()})`}
          value={filteredMetrics.newUsersLast7Days}
          trend="up"
        />

        <MetricCard
          icon={Image}
          label="Imagens Geradas"
          value={filteredMetrics.totalImagesGenerated.toLocaleString()}
          subValue={getDateRangeLabel()}
        />

        <MetricCard
          icon={Zap}
          label="Créditos Usados"
          value={filteredMetrics.totalCreditsUsed.toLocaleString()}
          subValue={getDateRangeLabel()}
        />

        {showFinancials && (
          <>
            <MetricCard
              icon={DollarSign}
              label="Revenue Total"
              value={`R$ ${mockMetrics.totalRevenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
              subValue="All-time"
              trend="up"
            />

            <MetricCard
              icon={TrendingUp}
              label="MRR"
              value={`R$ ${mockMetrics.mrr.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`}
              subValue={`${mockMetrics.conversionRate}% conversão`}
              trend="up"
            />
          </>
        )}
      </div>

      {/* Plan Distribution */}
      <div className="bg-white rounded-2xl border border-[#ECECF0] p-6">
        <h3 className="text-[#030213] text-xl font-semibold mb-4">Distribuição de Planos</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-xl">
            <p className="text-2xl font-bold text-[#030213]">{mockMetrics.planDistribution.free}</p>
            <p className="text-sm text-[#717182] mt-1">Free</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <p className="text-2xl font-bold text-[#030213]">{mockMetrics.planDistribution.starter}</p>
            <p className="text-sm text-[#717182] mt-1">Starter</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-xl">
            <p className="text-2xl font-bold text-[#030213]">{mockMetrics.planDistribution.professional}</p>
            <p className="text-sm text-[#717182] mt-1">Professional</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-xl">
            <p className="text-2xl font-bold text-[#030213]">{mockMetrics.planDistribution.trial}</p>
            <p className="text-sm text-[#717182] mt-1">Trial</p>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          📊 <strong>Nota:</strong> Os dados exibidos são mockados para demonstração.
          Em produção, serão buscados do Firestore em tempo real.
        </p>
      </div>
    </div>
  );
}
