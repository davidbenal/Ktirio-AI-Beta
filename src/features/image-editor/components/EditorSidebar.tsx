import { Upload, X, Loader2, ChevronLeft } from 'lucide-react';
import type { ReferenceImage } from '../types';
import EditorToolbar from './EditorToolbar';
import CreditsWarning from './CreditsWarning';
import type { CanvasTool } from '../hooks/useCanvasDrawing';
import { CreditsBadge } from '@/features/credits';

interface EditorSidebarProps {
  // State
  baseImage: string | null;
  objectImages: ReferenceImage[];
  prompt: string;
  isLoading: boolean;
  canGenerate: boolean;
  generationProgress?: string;

  // Credits
  userId: string | null;
  credits: number;
  onBuyCredits: () => void;

  // Tool state
  activeTool: CanvasTool;
  brushSize: number;

  // Callbacks
  onUploadClick: () => void;
  onAddReferenceImage: (url: string, name: string) => void;
  onDeleteReferenceImage: (id: string) => void;
  onPromptChange: (prompt: string) => void;
  onGenerate: () => void;
  onToolChange: (tool: CanvasTool) => void;
  onBrushSizeChange: (size: number) => void;
  onBack: () => void;
}

/**
 * Painel lateral esquerdo do Editor
 * Contém: Upload, Referências, Prompt, Ferramentas, Botão Gerar
 */
export default function EditorSidebar({
  baseImage,
  objectImages,
  prompt,
  isLoading,
  canGenerate,
  generationProgress,
  userId,
  credits,
  onBuyCredits,
  activeTool,
  brushSize,
  onUploadClick,
  onAddReferenceImage,
  onDeleteReferenceImage,
  onPromptChange,
  onGenerate,
  onToolChange,
  onBrushSizeChange,
  onBack,
}: EditorSidebarProps) {
  return (
    <aside className="w-80 bg-white rounded-2xl shadow-lg p-4 flex flex-col gap-4 h-full">
      {/* Header - Botão Voltar + Credits Badge */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Voltar"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-sm font-semibold text-gray-900">Editor IA</h2>
        </div>
        <CreditsBadge
          userId={userId}
          onClick={onBuyCredits}
          showPlusButton={false}
        />
      </div>

      {/* Credits Warning */}
      <CreditsWarning credits={credits} onBuyCredits={onBuyCredits} />

      {/* Imagem do Projeto */}
      <div className="bg-gray-100/70 border border-gray-200/80 rounded-xl p-3">
        <label className="text-xs text-gray-600 mb-2 block font-semibold uppercase tracking-wide">
          Imagem do Projeto
        </label>
        <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden mb-2">
          {baseImage ? (
            <img src={baseImage} alt="Projeto" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Upload className="w-8 h-8 mx-auto mb-2" />
                <p className="text-xs">Nenhuma imagem</p>
              </div>
            </div>
          )}
        </div>
        <button
          onClick={onUploadClick}
          className={`w-full rounded-lg px-3 py-2 text-sm flex items-center justify-center gap-2 transition-colors ${
            baseImage
              ? 'border border-gray-300 hover:bg-gray-50 text-gray-700'
              : 'bg-gray-900 hover:bg-gray-800 text-white'
          }`}
        >
          <Upload className="w-4 h-4" />
          {baseImage ? 'Alterar imagem' : 'Fazer upload'}
        </button>
      </div>

      {/* Referências do Projeto */}
      <div className="bg-gray-100/70 border border-gray-200/80 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs text-gray-600 block font-semibold uppercase tracking-wide">
            Referências
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = (ev) => {
                  onAddReferenceImage(
                    ev.target?.result as string,
                    file.name
                  );
                };
                reader.readAsDataURL(file);
              }
            }}
            className="hidden"
            id="reference-upload"
          />
          <label
            htmlFor="reference-upload"
            className="text-xs text-purple-600 hover:underline cursor-pointer font-medium"
          >
            + Adicionar
          </label>
        </div>

        {/* Lista de Referências */}
        {objectImages.length > 0 ? (
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {objectImages.map((ref) => (
              <div
                key={ref.id}
                className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-200"
              >
                <img
                  src={ref.url}
                  alt={ref.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-900 truncate">
                    {ref.name}
                  </p>
                </div>
                <button
                  onClick={() => onDeleteReferenceImage(ref.id)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                  title="Remover"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-500 py-2 text-center">
            Adicione imagens de referência para objetos específicos
          </p>
        )}
      </div>

      {/* Ferramentas */}
      <EditorToolbar
        activeTool={activeTool}
        brushSize={brushSize}
        onToolChange={onToolChange}
        onBrushSizeChange={onBrushSizeChange}
      />

      {/* Prompt */}
      <div className="bg-gray-100/70 border border-gray-200/80 rounded-xl p-3">
        <label className="text-xs text-gray-600 mb-2 block font-semibold uppercase tracking-wide">
          Descrição
        </label>
        <textarea
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="Descreva o que deseja criar ou modificar..."
          className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
          rows={3}
        />

        {/* Progress */}
        {generationProgress && (
          <p className="mt-2 text-xs text-gray-600">
            {generationProgress}
          </p>
        )}
      </div>

      {/* Botão Gerar Imagem */}
      <button
        onClick={onGenerate}
        disabled={!canGenerate || isLoading}
        className={`w-full rounded-lg px-4 py-3 flex items-center justify-center gap-2 transition-colors font-medium ${
          canGenerate && !isLoading
            ? 'bg-purple-600 hover:bg-purple-700 text-white'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Gerando...
          </>
        ) : (
          'Gerar imagem'
        )}
      </button>
    </aside>
  );
}
