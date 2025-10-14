/**
 * Onboarding Feature - Type Definitions
 */

// ========== WELCOME SCREEN ==========

export interface WelcomeScreenProps {
  userName?: string;
  onStartTour?: () => void;
  onSkipToApp?: () => void;
}

// ========== FEATURE TOUR ==========

export interface TourStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  iconColor: string;
  targetSelector: string; // CSS selector for element to highlight
  tooltipPosition: 'top' | 'bottom' | 'left' | 'right' | 'center';
  showSpecialCTA?: boolean;
}

export interface FeatureTourProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
}

// ========== FIRST PROJECT GUIDE ==========

export interface FirstProjectGuideProps {
  onUpload: () => void;
  onViewExamples: () => void;
}

// ========== PROGRESSIVE HINTS ==========

export type HintPosition = 'top' | 'bottom' | 'left' | 'right';

export type HintId =
  | 'download-image'
  | 'comparison-slider'
  | 'history-saved'
  | 'credits-warning';

export interface ProgressiveHintProps {
  isVisible: boolean;
  onDismiss: () => void;
  text: string;
  position?: HintPosition;
  targetSelector?: string;
  showArrow?: boolean;
  delay?: number; // Delay before showing (ms)
  autoDismissDelay?: number; // Auto-dismiss after N ms (optional)
}

export interface HintState {
  seen: Partial<Record<HintId, boolean>>;
}
