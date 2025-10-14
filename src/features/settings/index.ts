/**
 * Settings Feature - Public API
 *
 * Sistema completo de configurações do usuário
 * Inclui perfil, faturamento, notificações e segurança
 */

// ========== COMPONENTS ==========
export { default as Settings } from './components/Settings';
export { default as SettingsProfile } from './components/SettingsProfile';
export { default as SettingsBilling } from './components/SettingsBilling';
export { default as SettingsNotifications } from './components/SettingsNotifications';
export { default as SettingsSecurity } from './components/SettingsSecurity';

// ========== TYPES ==========
export type {
  SettingsTab,
  UserProfile,
  UserPreferences,
  PaymentMethod,
  Invoice,
  BillingSettings,
  ActiveSession,
  TwoFactorAuth,
  SecuritySettings,
  EmailNotifications,
  PushNotifications,
  WeeklyDigest,
  NotificationSettings,
} from './types';
