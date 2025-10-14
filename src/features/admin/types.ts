import { UserRole } from '@/types/roles';

/**
 * Admin Feature Types
 * Tipos específicos para funcionalidades administrativas
 */

// Date Range
export type DateRange = 'today' | '7days' | '30days' | '90days' | 'year' | 'all';

// Plan Filter
export type PlanFilter = 'all' | 'free' | 'starter' | 'professional' | 'trial';

// Admin User (extended from base User)
export interface AdminUser {
  id: string;
  email: string;
  name: string;
  plan: 'free' | 'starter' | 'professional';
  credits: number;
  createdAt: Date;
  lastAccess: Date;
  status: 'active' | 'suspended' | 'inactive';
  totalImagesGenerated: number;
  totalCreditsUsed: number;
  role?: UserRole;
}

// Dashboard Metrics
export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  newUsersLast7Days: number;
  totalCreditsUsed: number;
  totalImagesGenerated: number;
  totalRevenue: number;
  mrr: number;
  conversionRate: number;
  planDistribution: {
    free: number;
    starter: number;
    professional: number;
    trial: number;
  };
}

// Chart Data
export interface ChartDataPoint {
  date?: string;
  day?: string;
  users?: number;
  images?: number;
}

export interface PlanDistributionData {
  name: string;
  value: number;
  color: string;
}

// Activity
export interface RecentActivity {
  id: string;
  action: string;
  user: string;
  time: string;
  type: 'signup' | 'upgrade' | 'coupon' | 'image' | 'cancel';
}

// Coupon
export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxUses: number;
  currentUses: number;
  expiresAt: Date | null;
  isActive: boolean;
  appliesTo: 'all' | 'starter' | 'professional';
  createdAt: Date;
  createdBy: string;
}

// Trial Link
export interface TrialLink {
  id: string;
  code: string;
  label: string;
  trialDays: number;
  maxUses: number;
  currentUses: number;
  expiresAt: Date | null;
  isActive: boolean;
  createdAt: Date;
  createdBy: string;
}

// User Status
export type UserStatus = 'active' | 'suspended' | 'inactive';

// User Plan
export type UserPlan = 'free' | 'starter' | 'professional';

// User Actions
export type UserAction = 'edit' | 'viewDetails' | 'adjustCredits' | 'suspendUser' | 'deleteUser' | 'changeRole';
