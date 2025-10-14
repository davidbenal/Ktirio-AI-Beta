import { AlertTriangle } from 'lucide-react';

interface CreditsWarningProps {
  credits: number;
  onBuyCredits: () => void;
}

/**
 * Aviso de créditos baixos no Editor
 * Exibido quando créditos < 5
 */
export default function CreditsWarning({ credits, onBuyCredits }: CreditsWarningProps) {
  // Não exibir se créditos >= 5
  if (credits >= 5) {
    return null;
  }

  const isOutOfCredits = credits === 0;

  return (
    <div
      className={`rounded-lg p-3 flex items-start gap-3 ${
        isOutOfCredits
          ? 'bg-red-50 border border-red-200'
          : 'bg-yellow-50 border border-yellow-200'
      }`}
    >
      <AlertTriangle
        className={`w-5 h-5 shrink-0 mt-0.5 ${
          isOutOfCredits ? 'text-red-600' : 'text-yellow-600'
        }`}
      />
      <div className="flex-1 min-w-0">
        <h4
          className={`text-sm font-semibold mb-1 ${
            isOutOfCredits ? 'text-red-900' : 'text-yellow-900'
          }`}
        >
          {isOutOfCredits ? 'Sem créditos!' : 'Créditos baixos'}
        </h4>
        <p
          className={`text-xs mb-2 ${
            isOutOfCredits ? 'text-red-700' : 'text-yellow-700'
          }`}
        >
          {isOutOfCredits
            ? 'Você não tem créditos disponíveis. Compre mais para continuar gerando imagens.'
            : `Você tem apenas ${credits} ${
                credits === 1 ? 'crédito' : 'créditos'
              }. Considere comprar mais.`}
        </p>
        <button
          onClick={onBuyCredits}
          className={`text-xs font-medium px-3 py-1.5 rounded transition-colors ${
            isOutOfCredits
              ? 'bg-red-600 hover:bg-red-700 text-white'
              : 'bg-yellow-600 hover:bg-yellow-700 text-white'
          }`}
        >
          Comprar Créditos
        </button>
      </div>
    </div>
  );
}
