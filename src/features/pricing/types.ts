/**
 * Pricing & Monetization Feature - Type Definitions
 */

// ========== PLANS ==========

export type PlanId = 'free' | 'starter' | 'professional';
export type BillingPeriod = 'monthly' | 'yearly';

export interface Plan {
  id: PlanId;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  credits: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
  buttonVariant: 'default' | 'outline';
}

// ========== PRICING COMPONENT ==========

export interface PricingProps {
  onBack?: () => void;
  onSelectPlan?: (planId: PlanId, period: BillingPeriod) => void;
  defaultPeriod?: BillingPeriod;
}

// ========== SUBSCRIPTION PRICING ==========

export interface SubscriptionPricingProps {
  currentPlan?: PlanId;
  onSelectPlan?: (planId: PlanId, period: BillingPeriod) => void;
  defaultPeriod?: BillingPeriod;
}

// ========== UPGRADE MODAL ==========

export type UpgradeContext = 'feature' | 'projects' | 'trial' | 'credits' | 'general';

export interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: UpgradeContext;
  onSelectPlan?: (planId: PlanId, period: BillingPeriod) => void;
}

// ========== SOFT PAYWALL ==========

export type SoftPaywallVariant =
  | 'no-credits'
  | 'max-projects'
  | 'premium-feature'
  | 'trial-ended';

export interface SoftPaywallProps {
  variant: SoftPaywallVariant;
  onUpgrade: () => void;
  onClose?: () => void;
}

// ========== FEATURE LOCK MODAL ==========

export type FeatureType =
  | 'advanced-editor'
  | 'batch-processing'
  | 'custom-styles'
  | 'api-access'
  | 'priority-support'
  | 'white-label'
  | 'team-collaboration';

export interface FeatureLockModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: FeatureType;
  onUpgrade: () => void;
  onViewAllPlans?: () => void;
}

// ========== UPGRADE SUCCESS/CANCELED ==========

export interface UpgradeSuccessProps {
  planName: string;
  onContinue: () => void;
}

export interface UpgradeCanceledProps {
  onRetry: () => void;
  onClose: () => void;
}

// ========== COMPARISON TABLE ==========

export interface ComparisonRowData {
  feature: string;
  tooltip: string;
  values: (boolean | string)[];
  isLast?: boolean;
}
