/**
 * Barrel export for all hooks
 * Allows importing from a single location:
 * import { useAuth, useCredits, useProjects } from '@/hooks'
 * 
 * Note: Feature-based hooks are re-exported here for backward compatibility
 */

// Re-export from feature-based hooks
export { useAuth } from '@/features/authentication/hooks/useAuth';
export { useCredits } from '@/features/credits/hooks/useCredits';
export { useImageGeneration } from '@/features/image-editor/hooks/useImageGeneration';
export { useProgressiveHints } from '@/features/onboarding/hooks/useProgressiveHints';

// Keep non-duplicate hooks local
export { useFirebaseUser } from './useFirebaseUser';
export { useProjects } from './useProjects';
export { useImageUpload } from './useImageUpload';
export { useCanvasDrawing } from './useCanvasDrawing';
