/**
 * Settings Feature - Type Definitions
 */

// ========== SETTINGS TABS ==========

export type SettingsTab =
  | 'profile'
  | 'billing'
  | 'notifications'
  | 'security';

// ========== PROFILE ==========

export interface UserProfile {
  fullName: string;
  username: string;
  email: string;
  bio: string;
  avatarUrl: string;
}

export interface UserPreferences {
  language: 'pt-BR' | 'en-US' | 'es-ES';
  theme: 'light' | 'dark' | 'system';
  dateFormat: 'DD/MM/AAAA' | 'MM/DD/AAAA' | 'AAAA-MM-DD';
}

// ========== BILLING ==========

export interface PaymentMethod {
  id: string;
  brand: string;
  lastFour: string;
  expiryMonth: string;
  expiryYear: string;
  isDefault: boolean;
}

export interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: string;
  status: 'paid' | 'pending' | 'overdue';
  pdfUrl?: string;
}

export interface BillingSettings {
  email: string;
  currency: 'BRL' | 'USD' | 'EUR';
  autoInvoice: boolean;
  taxId?: string;
  address?: string;
}

// ========== SECURITY ==========

export interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  ip: string;
  lastActivity: string;
  isCurrent: boolean;
  icon: 'desktop' | 'mobile';
}

export interface TwoFactorAuth {
  enabled: boolean;
  method: 'app' | 'sms' | null;
  backupCodes?: string[];
}

export interface SecuritySettings {
  passwordLastChanged: Date;
  twoFactorAuth: TwoFactorAuth;
  activeSessions: ActiveSession[];
}

// ========== NOTIFICATIONS ==========

export interface EmailNotifications {
  projects: boolean;
  billing: boolean;
  updates: boolean;
  marketing: boolean;
}

export interface PushNotifications {
  enabled: boolean;
  generationComplete: boolean;
  lowCredits: boolean;
}

export interface WeeklyDigest {
  enabled: boolean;
  day: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
}

export interface NotificationSettings {
  email: EmailNotifications;
  push: PushNotifications;
  weekly: WeeklyDigest;
}
