import { Ticket } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Coupon } from '../types';

// Mock coupons data
const mockCoupons: Coupon[] = [
  {
    id: '1',
    code: 'WELCOME20',
    description: 'Desconto de boas-vindas',
    discountType: 'percentage',
    discountValue: 20,
    maxUses: 100,
    currentUses: 45,
    expiresAt: new Date('2025-12-31'),
    isActive: true,
    appliesTo: 'all',
    createdAt: new Date('2024-01-01'),
    createdBy: 'admin@ktirio.ai',
  },
  {
    id: '2',
    code: 'PRO50',
    description: 'R$ 50 OFF no plano Professional',
    discountType: 'fixed',
    discountValue: 50,
    maxUses: 50,
    currentUses: 12,
    expiresAt: new Date('2025-06-30'),
    isActive: true,
    appliesTo: 'professional',
    createdAt: new Date('2024-02-15'),
    createdBy: 'admin@ktirio.ai',
  },
];

/**
 * CouponsManager - Gerenciamento de cupons de desconto
 * Criar, editar e monitorar cupons
 */
export default function CouponsManager() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#030213]">Cupons</h2>
          <p className="text-[#717182] mt-1">{mockCoupons.length} cupons ativos</p>
        </div>
      </div>

      {/* Coupons List */}
      <div className="grid gap-4">
        {mockCoupons.map((coupon) => (
          <div key={coupon.id} className="bg-white rounded-2xl border border-[#ECECF0] p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-purple-700 flex items-center justify-center">
                  <Ticket className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-[#030213]">{coupon.code}</h3>
                    {coupon.isActive && (
                      <Badge className="bg-green-100 text-green-700">Ativo</Badge>
                    )}
                  </div>
                  <p className="text-sm text-[#717182] mb-3">{coupon.description}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-[#717182]">Desconto:</span>{' '}
                      <span className="font-medium text-[#030213]">
                        {coupon.discountType === 'percentage'
                          ? `${coupon.discountValue}%`
                          : `R$ ${coupon.discountValue}`}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#717182]">Usos:</span>{' '}
                      <span className="font-medium text-[#030213]">
                        {coupon.currentUses} / {coupon.maxUses}
                      </span>
                    </div>
                    {coupon.expiresAt && (
                      <div>
                        <span className="text-[#717182]">Expira:</span>{' '}
                        <span className="font-medium text-[#030213]">
                          {coupon.expiresAt.toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-32">
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-600 rounded-full"
                    style={{ width: `${(coupon.currentUses / coupon.maxUses) * 100}%` }}
                  />
                </div>
                <p className="text-xs text-[#717182] mt-1 text-right">
                  {Math.round((coupon.currentUses / coupon.maxUses) * 100)}% usado
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-900">
          📊 <strong>Nota:</strong> Gerenciador simplificado.
          Funcionalidades completas (criar, editar, desativar) serão implementadas em versão futura.
        </p>
      </div>
    </div>
  );
}
