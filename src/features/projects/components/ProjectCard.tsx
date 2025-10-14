import { useState } from 'react';
import { MoreVertical, Trash2, Image as ImageIcon } from 'lucide-react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onOpen: (projectId: string) => void;
  onDelete: (projectId: string) => void;
}

/**
 * Card de projeto na gallery
 * Exibe thumbnail, nome, data e ações
 */
export default function ProjectCard({ project, onOpen, onDelete }: ProjectCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(date);
  };

  return (
    <div
      className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
      onClick={() => onOpen(project.id)}
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-gray-100 relative overflow-hidden">
        {project.thumbnail || project.currentImage || project.baseImage ? (
          <img
            src={project.thumbnail || project.currentImage || project.baseImage || ''}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <ImageIcon className="w-12 h-12" />
          </div>
        )}

        {/* Overlay com ações (aparece no hover) */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />

        {/* Menu de ações */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-lg hover:bg-white transition-colors"
            title="Mais opções"
          >
            <MoreVertical className="w-4 h-4 text-gray-700" />
          </button>

          {/* Dropdown menu */}
          {showMenu && (
            <div
              className="absolute top-full right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10 min-w-[160px]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => {
                  setShowMenu(false);
                  onDelete(project.id);
                }}
                className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Excluir projeto
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Informações */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 truncate mb-1">{project.name}</h3>
        <p className="text-xs text-gray-500">
          Atualizado em {formatDate(project.updatedAt)}
        </p>
        {project.version > 1 && (
          <p className="text-xs text-purple-600 mt-1">
            {project.version} {project.version === 1 ? 'versão' : 'versões'}
          </p>
        )}
      </div>
    </div>
  );
}
