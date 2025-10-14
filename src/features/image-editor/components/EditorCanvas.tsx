import type { RefObject } from 'react';
import type { CanvasTool } from '../hooks/useCanvasDrawing';

interface EditorCanvasProps {
  currentImage: string | null;
  activeTool: CanvasTool;
  zoom: number;
  pan: { x: number; y: number };
  isPanning: boolean;
  instructionCanvasRef: RefObject<HTMLCanvasElement>;
  maskCanvasRef: RefObject<HTMLCanvasElement>;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: (e: React.MouseEvent) => void;
}

/**
 * Canvas do Editor com 3 camadas:
 * 1. Base Image (imagem de fundo)
 * 2. Instruction Canvas (camada vermelha para instruções)
 * 3. Mask Canvas (camada branca translúcida para seleção)
 */
export default function EditorCanvas({
  currentImage,
  activeTool,
  zoom,
  pan,
  isPanning,
  instructionCanvasRef,
  maskCanvasRef,
  onMouseDown,
  onMouseMove,
  onMouseUp,
}: EditorCanvasProps) {
  const getCursor = () => {
    if (activeTool === 'move') {
      return isPanning ? 'cursor-grabbing' : 'cursor-grab';
    }
    if (activeTool === 'brush' || activeTool === 'select') {
      return 'cursor-crosshair';
    }
    if (activeTool === 'eraser') {
      return 'cursor-pointer';
    }
    return 'cursor-default';
  };

  return (
    <div
      className={`flex-1 bg-gray-50 relative overflow-hidden ${getCursor()}`}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {currentImage ? (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Camada 1: Imagem Base */}
          <img
            src={currentImage}
            alt="Canvas"
            className="max-w-full max-h-full shadow-2xl"
            style={{
              pointerEvents: 'none',
              transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
            }}
          />

          {/* Camada 2: Canvas de Instrução (Red Brush Layer) */}
          <canvas
            ref={instructionCanvasRef}
            className="absolute max-w-full max-h-full"
            style={{
              pointerEvents: activeTool === 'brush' ? 'auto' : 'none',
              cursor: activeTool === 'brush' ? 'crosshair' : 'default',
              transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
            }}
          />

          {/* Camada 3: Canvas de Máscara (White Translucent Layer) */}
          <canvas
            ref={maskCanvasRef}
            className="absolute max-w-full max-h-full"
            style={{
              pointerEvents: activeTool === 'select' ? 'auto' : 'none',
              cursor: activeTool === 'select' ? 'crosshair' : 'default',
              transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
            }}
          />
        </div>
      ) : (
        // Estado vazio - sem imagem
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              Nenhuma imagem carregada
            </h3>
            <p className="text-sm text-gray-500">
              Faça upload de uma imagem no painel lateral para começar
            </p>
          </div>
        </div>
      )}

      {/* Zoom Indicator */}
      {currentImage && zoom !== 1 && (
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-lg">
          <span className="text-xs font-medium text-gray-700">
            {Math.round(zoom * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}
