/**
 * Admin Feature
 * Funcionalidades administrativas do sistema
 */

// Components
export { default as Dashboard } from './components/Dashboard';
export { default as UsersTable } from './components/UsersTable';
export { default as CouponsManager } from './components/CouponsManager';
export { default as TrialLinksManager } from './components/TrialLinksManager';

// Types
export type {
  DateRange,
  PlanFilter,
  AdminUser,
  DashboardMetrics,
  ChartDataPoint,
  PlanDistributionData,
  RecentActivity,
  Coupon,
  TrialLink,
  UserStatus,
  UserPlan,
  UserAction,
} from './types';
