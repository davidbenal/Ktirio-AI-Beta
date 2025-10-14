/**
 * Onboarding Feature - Public API
 *
 * Sistema completo de onboarding com welcome screen, tour guiado,
 * primeiro projeto e dicas progressivas
 */

// ========== COMPONENTS ==========
export { default as WelcomeScreen } from './components/WelcomeScreen';
export { default as FeatureTour } from './components/FeatureTour';
export { default as FirstProjectGuide } from './components/FirstProjectGuide';
export { default as ProgressiveHint } from './components/ProgressiveHint';

// ========== HOOKS ==========
export { useProgressiveHints } from './hooks/useProgressiveHints';

// ========== TYPES ==========
export type {
  WelcomeScreenProps,
  TourStep,
  FeatureTourProps,
  FirstProjectGuideProps,
  HintPosition,
  HintId,
  ProgressiveHintProps,
  HintState,
} from './types';
