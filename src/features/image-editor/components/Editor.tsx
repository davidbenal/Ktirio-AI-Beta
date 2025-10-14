/**
 * Image Editor Component - Versão Refatorada
 *
 * Editor modular de imagens com IA Gemini 2.5 Flash Image
 * Arquitetura: Componentes independentes + Orquestrador
 */

import { useState, useEffect } from 'react';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';
import { useToast } from '@/components/ToastProvider';
import { useImageGeneration } from '../hooks/useImageGeneration';
import { useCanvasDrawing } from '../hooks/useCanvasDrawing';
import type { CanvasTool } from '../hooks/useCanvasDrawing';

// Subcomponentes
import EditorLoadingSkeleton from './EditorLoadingSkeleton';
import EditorSidebar from './EditorSidebar';
import EditorCanvas from './EditorCanvas';
import EditPromptModal from './EditPromptModal';

// Componentes de créditos
import { CreditLimitModal, BuyCreditsModal, useCredits } from '@/features/credits';

interface EditorProps {
  projectId: string | null;
  onBack: () => void;
  onOpenUpgradeModal?: (context: 'feature' | 'projects' | 'trial' | 'credits') => void;
  onUploadComplete?: () => void;
  shouldOpenUploadOnMount?: boolean;
  isFirstTimeUser?: boolean;
  onFirstProjectComplete?: () => void;
}

export default function Editor({
  projectId,
  onBack,
  onUploadComplete: _onUploadComplete,
  shouldOpenUploadOnMount = false,
  isFirstTimeUser = false,
  onFirstProjectComplete
}: EditorProps) {
  const { user } = useFirebaseUser();
  const { showSuccess, showError, showInfo } = useToast();

  // Hook de créditos
  const { credits, consumeCredits } = useCredits(user?.uid || null);

  // Estado do Editor
  const [activeTool, setActiveTool] = useState<CanvasTool>('select');
  const [brushSize, setBrushSize] = useState(50);
  const [isLoadingEditor, setIsLoadingEditor] = useState(true);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showCreditLimitModal, setShowCreditLimitModal] = useState(false);
  const [showBuyCreditsModal, setShowBuyCreditsModal] = useState(false);

  // Hook de geração de imagens com IA
  const imageGen = useImageGeneration(
    projectId || 'new-project',
    [] // Histórico inicial vazio
  );

  // Hook de canvas drawing (sistema de 3 camadas)
  const canvas = useCanvasDrawing({
    tool: activeTool,
    brushSize,
    baseImage: imageGen.baseImage,
  });

  // Estado do EditPromptModal
  const [editPromptModal, setEditPromptModal] = useState<{
    isOpen: boolean;
    position: { x: number; y: number };
  }>({ isOpen: false, position: { x: 0, y: 0 } });

  // Simular carregamento inicial do editor
  useEffect(() => {
    setIsLoadingEditor(true);
    const timer = setTimeout(() => {
      setIsLoadingEditor(false);

      // Se for first-time user, abrir upload modal
      if (shouldOpenUploadOnMount && isFirstTimeUser) {
        setTimeout(() => {
          setShowUploadModal(true);
        }, 300);
      } else if (!projectId) {
        // Mostrar mensagem informativa para novo projeto
        setTimeout(() => {
          showInfo(
            'Novo projeto criado!',
            'Faça upload de uma imagem para começar a editar.'
          );
        }, 300);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [projectId, shouldOpenUploadOnMount, isFirstTimeUser, showInfo]);

  // Handler para gerar imagem
  const handleGenerate = async () => {
    if (!imageGen.canGenerate || imageGen.isLoading) {
      return;
    }

    // Verificar créditos
    if (credits < 1) {
      setShowCreditLimitModal(true);
      return;
    }

    // Extrair dados do canvas
    const instructionData = canvas.getInstructionData();
    const maskData = canvas.getMaskData();

    // Gerar imagem
    const result = await imageGen.generate(
      imageGen.prompt,
      instructionData,
      maskData,
      true // Otimizar prompt
    );

    if (result.success) {
      // Consumir 1 crédito
      try {
        await consumeCredits(1, 'Geração de imagem no Editor');
        showSuccess('Imagem gerada!', 'Sua nova imagem foi criada com sucesso.');
      } catch (error) {
        showError('Erro ao consumir créditos', 'A imagem foi gerada mas não foi possível descontar os créditos.');
        console.error('Erro ao consumir créditos:', error);
      }

      // Limpar canvas após geração
      canvas.clearInstructionCanvas();
      canvas.clearMaskCanvas();

      // Callback para first-time user
      if (isFirstTimeUser && onFirstProjectComplete) {
        onFirstProjectComplete();
      }
    } else {
      showError('Erro na geração', result.error || 'Ocorreu um erro ao gerar a imagem.');
    }
  };

  // Handler para upload de imagem
  const handleUploadClick = () => {
    setShowUploadModal(true);
  };

  // Handler para comprar créditos
  const handleBuyCredits = () => {
    setShowBuyCreditsModal(true);
    setShowCreditLimitModal(false); // Fechar modal de limite se estiver aberto
  };

  // Handler para voltar
  const handleBack = () => {
    // TODO: Salvar estado do projeto antes de voltar
    onBack();
  };

  // Mostrar skeleton durante carregamento
  if (isLoadingEditor) {
    return <EditorLoadingSkeleton />;
  }

  return (
    <div className="size-full flex gap-4 p-4 relative bg-gray-50">
      {/* Painel Lateral Esquerdo */}
      <EditorSidebar
        baseImage={imageGen.baseImage}
        objectImages={imageGen.objectImages}
        prompt={imageGen.prompt}
        isLoading={imageGen.isLoading}
        canGenerate={imageGen.canGenerate}
        generationProgress={imageGen.generationProgress}
        userId={user?.uid || null}
        credits={credits}
        onBuyCredits={handleBuyCredits}
        activeTool={activeTool}
        brushSize={brushSize}
        onUploadClick={handleUploadClick}
        onAddReferenceImage={(url, name) => imageGen.handleAddReferenceImage(url, name, [])}
        onDeleteReferenceImage={imageGen.handleDeleteReferenceImage}
        onPromptChange={imageGen.setPrompt}
        onGenerate={handleGenerate}
        onToolChange={setActiveTool}
        onBrushSizeChange={setBrushSize}
        onBack={handleBack}
      />

      {/* Área Central - Canvas */}
      <main className="flex-1 bg-white rounded-2xl shadow-lg overflow-hidden relative flex flex-col">
        <EditorCanvas
          currentImage={imageGen.currentImage}
          activeTool={activeTool}
          zoom={canvas.zoom}
          pan={canvas.pan}
          isPanning={canvas.isPanning}
          instructionCanvasRef={canvas.instructionCanvasRef}
          maskCanvasRef={canvas.maskCanvasRef}
          onMouseDown={canvas.handleMouseDown}
          onMouseMove={canvas.handleMouseMove}
          onMouseUp={canvas.handleMouseUp}
        />
      </main>

      {/* Edit Prompt Modal */}
      <EditPromptModal
        isOpen={editPromptModal.isOpen}
        position={editPromptModal.position}
        onApply={(prompt) => {
          imageGen.setPrompt(prompt);
          setEditPromptModal({ isOpen: false, position: { x: 0, y: 0 } });
        }}
        onCancel={() => {
          setEditPromptModal({ isOpen: false, position: { x: 0, y: 0 } });
        }}
      />

      {/* Credit Limit Modal */}
      <CreditLimitModal
        isOpen={showCreditLimitModal}
        onClose={() => setShowCreditLimitModal(false)}
        onBuyCredits={handleBuyCredits}
        requiredCredits={1}
        currentCredits={credits}
      />

      {/* Buy Credits Modal */}
      <BuyCreditsModal
        isOpen={showBuyCreditsModal}
        onClose={() => setShowBuyCreditsModal(false)}
        userId={user?.uid || null}
      />

      {/* TODO: Upload Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowUploadModal(false)}
        >
          <div
            className="bg-white rounded-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold mb-4">Upload de Imagem</h3>
            <p className="text-sm text-gray-600 mb-4">
              Funcionalidade de upload será implementada em breve.
            </p>
            <button
              onClick={() => setShowUploadModal(false)}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
