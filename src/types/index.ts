/**
 * Barrel export for all types
 * Allows importing types from a single location:
 * import { CreditsData, EditorState, UserRole } from '@/types'
 */

// Credits types
export type {
  SubscriptionCredits,
  CreditPack,
  CreditsData,
  PlanType,
  PackType,
  Plan,
  Pack,
  CheckoutResponse
} from './credits';

// Editor types
export type {
  ReferenceImage,
  BrushMode,
  EditorTool,
  VersionHistory,
  CanvasState,
  SelectionArea,
  GenerationConfig,
  GenerationResult,
  EditorState
} from './editor';

// Roles and permissions
export type {
  UserRole,
  AdminUser,
  Coupon,
  TrialLink,
  UserPermissions
} from './roles';

// Export role constants and permission functions
export {
  UserRole as UserRoleEnum,
  canViewFinancials,
  canManageUsers,
  canManageCoupons,
  canManageAdmins,
  canDeleteUsers,
  canEditCoupons,
  isAdmin
} from './roles';
