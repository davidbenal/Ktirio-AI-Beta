/**
 * Barrel export for all services
 * Allows importing from a single location:
 * import { editImageWithMask, optimizePrompt } from '@/services'
 */

export {
  editImageWithMask,
  optimizePrompt,
  analyzeRoomImage,
  generateDesignVariations
} from './geminiService';
