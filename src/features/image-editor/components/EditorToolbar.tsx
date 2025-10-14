import { Pencil, Eraser, Hand, Move } from 'lucide-react';
import type { CanvasTool } from '../hooks/useCanvasDrawing';

interface EditorToolbarProps {
  activeTool: CanvasTool;
  brushSize: number;
  onToolChange: (tool: CanvasTool) => void;
  onBrushSizeChange: (size: number) => void;
}

/**
 * Barra de ferramentas do Editor
 * Contém: Select, Brush, Eraser, Move + Brush Size slider
 */
export default function EditorToolbar({
  activeTool,
  brushSize,
  onToolChange,
  onBrushSizeChange,
}: EditorToolbarProps) {
  const tools: Array<{ id: CanvasTool; icon: typeof Pencil; label: string; description: string }> = [
    {
      id: 'select',
      icon: Hand,
      label: 'Selecionar',
      description: 'Desenhe área para editar'
    },
    {
      id: 'brush',
      icon: Pencil,
      label: 'Pincel',
      description: 'Desenhe instruções'
    },
    {
      id: 'eraser',
      icon: Eraser,
      label: 'Borracha',
      description: 'Apague desenhos'
    },
    {
      id: 'move',
      icon: Move,
      label: 'Mover',
      description: 'Pan e zoom'
    },
  ];

  return (
    <div className="space-y-4">
      {/* Título */}
      <div>
        <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
          Ferramentas
        </h3>
      </div>

      {/* Botões de Ferramentas */}
      <div className="grid grid-cols-2 gap-2">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;

          return (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              className={`
                flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all
                ${isActive
                  ? 'bg-purple-50 border-purple-500 text-purple-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                }
              `}
              title={tool.description}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{tool.label}</span>
            </button>
          );
        })}
      </div>

      {/* Brush Size Slider */}
      {(activeTool === 'brush' || activeTool === 'eraser' || activeTool === 'select') && (
        <div className="space-y-2">
          <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide flex items-center justify-between">
            <span>Tamanho do Pincel</span>
            <span className="text-purple-600 font-mono">{brushSize}px</span>
          </label>
          <input
            type="range"
            min="10"
            max="100"
            value={brushSize}
            onChange={(e) => onBrushSizeChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>10px</span>
            <span>100px</span>
          </div>
        </div>
      )}

      {/* Dica da Ferramenta Ativa */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
        <p className="text-xs text-blue-800">
          {activeTool === 'select' && '✨ Desenhe uma área para editar com IA'}
          {activeTool === 'brush' && '🎨 Desenhe instruções em vermelho'}
          {activeTool === 'eraser' && '🧹 Apague suas marcações'}
          {activeTool === 'move' && '🖐️ Arraste para mover, scroll para zoom'}
        </p>
      </div>
    </div>
  );
}
