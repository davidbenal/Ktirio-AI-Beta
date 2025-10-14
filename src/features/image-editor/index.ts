/**
 * Image Editor Feature - Public API
 *
 * Sistema completo de edição de imagens com IA Gemini 2.5 Flash Image
 * Inclui canvas com 3 camadas, ferramentas de desenho, e geração com IA
 *
 * Versão refatorada com arquitetura modular
 */

// ========== COMPONENTS ==========
export { default as Editor } from './components/Editor';
export { default as EditPromptModal } from './components/EditPromptModal';
export { default as EditorLoadingSkeleton } from './components/EditorLoadingSkeleton';
export { default as EditorToolbar } from './components/EditorToolbar';
export { default as EditorCanvas } from './components/EditorCanvas';
export { default as EditorSidebar } from './components/EditorSidebar';
export { default as CreditsWarning } from './components/CreditsWarning';

// ========== HOOKS ==========
export { useImageGeneration } from './hooks/useImageGeneration';
export { useImageUpload } from './hooks/useImageUpload';
export { useCanvasDrawing } from './hooks/useCanvasDrawing';

// ========== SERVICES ==========
export {
  editImageWithMask,
  optimizePrompt,
  analyzeRoomImage,
} from './services/geminiService';

// ========== TYPES ==========
export type {
  ReferenceImage,
  BrushMode,
  EditorTool,
  VersionHistory,
  CanvasState,
  SelectionArea,
  GenerationConfig,
  GenerationResult,
  EditorState,
} from './types';

// Re-export canvas drawing types
export type { CanvasTool } from './hooks/useCanvasDrawing';
