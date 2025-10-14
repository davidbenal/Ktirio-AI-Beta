/**
 * Barrel export for all hooks
 * Allows importing from a single location:
 * import { useAuth, useCredits, useProjects } from '@/hooks'
 */

export { useAuth } from './useAuth';
export { useCredits } from './useCredits';
export { useFirebaseUser } from './useFirebaseUser';
export { useProjects } from './useProjects';
export { useImageGeneration } from './useImageGeneration';
export { useImageUpload } from './useImageUpload';
export { useCanvasDrawing } from './useCanvasDrawing';
export { useProgressiveHints } from './useProgressiveHints';
