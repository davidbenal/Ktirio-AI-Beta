import { Pricing } from '@/features/pricing';
import { useNavigate } from 'react-router-dom';
import type { PlanId, BillingPeriod } from '@/features/pricing';

/**
 * PricingPage - Página de planos e preços
 * Wrapper para Pricing (ETAPA 12)
 */
export default function PricingPage() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  const handleSelectPlan = (planId: PlanId, period: BillingPeriod) => {
    // TODO: Implementar fluxo de checkout (ETAPA futura)
    console.log('Selected plan:', planId, period);
    // Por enquanto, apenas navega de volta
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Pricing
        onBack={handleBack}
        onSelectPlan={handleSelectPlan}
        defaultPeriod="yearly"
      />
    </div>
  );
}
