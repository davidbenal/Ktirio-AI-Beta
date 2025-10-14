import { Link, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { TrialLink } from '../types';

// Mock trial links data
const mockTrialLinks: TrialLink[] = [
  {
    id: '1',
    code: 'TRIAL30-BETA',
    label: 'Beta Testers - 30 dias',
    trialDays: 30,
    maxUses: 100,
    currentUses: 67,
    expiresAt: new Date('2025-12-31'),
    isActive: true,
    createdAt: new Date('2024-01-01'),
    createdBy: 'admin@ktirio.ai',
  },
  {
    id: '2',
    code: 'TRIAL14-PARTNERS',
    label: 'Parceiros - 14 dias',
    trialDays: 14,
    maxUses: 50,
    currentUses: 23,
    expiresAt: new Date('2025-06-30'),
    isActive: true,
    createdAt: new Date('2024-02-01'),
    createdBy: 'admin@ktirio.ai',
  },
];

/**
 * TrialLinksManager - Gerenciamento de links de trial
 * Criar e monitorar links de trial para novos usuários
 */
export default function TrialLinksManager() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    const link = `https://ktirio.ai/signup?trial=${code}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#030213]">Links de Trial</h2>
          <p className="text-[#717182] mt-1">{mockTrialLinks.length} links ativos</p>
        </div>
      </div>

      {/* Trial Links List */}
      <div className="grid gap-4">
        {mockTrialLinks.map((link) => (
          <div key={link.id} className="bg-white rounded-2xl border border-[#ECECF0] p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                  <Link className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold text-[#030213]">{link.label}</h3>
                    {link.isActive && (
                      <Badge className="bg-green-100 text-green-700">Ativo</Badge>
                    )}
                  </div>

                  {/* Link URL */}
                  <div className="bg-[#FAFAFA] rounded-lg p-3 mb-3 flex items-center justify-between">
                    <code className="text-sm text-[#030213] font-mono">
                      https://ktirio.ai/signup?trial={link.code}
                    </code>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(link.code, link.id)}
                      className="ml-2"
                    >
                      {copiedId === link.id ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-[#717182]">Trial:</span>{' '}
                      <span className="font-medium text-[#030213]">
                        {link.trialDays} dias
                      </span>
                    </div>
                    <div>
                      <span className="text-[#717182]">Usos:</span>{' '}
                      <span className="font-medium text-[#030213]">
                        {link.currentUses} / {link.maxUses}
                      </span>
                    </div>
                    {link.expiresAt && (
                      <div>
                        <span className="text-[#717182]">Expira:</span>{' '}
                        <span className="font-medium text-[#030213]">
                          {link.expiresAt.toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${(link.currentUses / link.maxUses) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-[#717182] mt-1">
                      {Math.round((link.currentUses / link.maxUses) * 100)}% dos usos disponíveis
                    </p>
                  </div>
                </div>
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
