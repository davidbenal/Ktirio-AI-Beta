/**
 * Pricing & Monetization Feature - Public API
 *
 * Sistema completo de monetização incluindo:
 * - Páginas de pricing
 * - Modais de upgrade
 * - Soft paywalls
 * - Feature lock modals
 * - Success/Canceled screens
 */

// ========== COMPONENTS ==========
export { default as Pricing } from './components/Pricing';
export { default as SubscriptionPricing } from './components/SubscriptionPricing';
export { default as UpgradeModal } from './components/UpgradeModal';
export { default as SoftPaywall } from './components/SoftPaywall';
export { default as FeatureLockModal } from './components/FeatureLockModal';
export { default as UpgradeSuccess } from './components/UpgradeSuccess';
export { default as UpgradeCanceled } from './components/UpgradeCanceled';

// ========== TYPES ==========
export type {
  PlanId,
  BillingPeriod,
  Plan,
  PricingProps,
  SubscriptionPricingProps,
  UpgradeContext,
  UpgradeModalProps,
  SoftPaywallVariant,
  SoftPaywallProps,
  FeatureType,
  FeatureLockModalProps,
  UpgradeSuccessProps,
  UpgradeCanceledProps,
  ComparisonRowData,
} from './types';
