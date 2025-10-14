import { FolderOpen, Plus } from 'lucide-react';

interface EmptyStateGalleryProps {
  hasSearchQuery?: boolean;
  onCreateProject: () => void;
}

/**
 * Estado vazio da gallery de projetos
 * Exibido quando não há projetos ou busca não retorna resultados
 */
export default function EmptyStateGallery({
  hasSearchQuery = false,
  onCreateProject,
}: EmptyStateGalleryProps) {
  if (hasSearchQuery) {
    // Estado: busca sem resultados
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <FolderOpen className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Nenhum projeto encontrado
        </h3>
        <p className="text-sm text-gray-600 text-center max-w-sm">
          Tente ajustar sua busca ou crie um novo projeto.
        </p>
      </div>
    );
  }

  // Estado: sem projetos
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mb-6">
        <FolderOpen className="w-12 h-12 text-purple-600" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">
        Nenhum projeto ainda
      </h3>
      <p className="text-sm text-gray-600 text-center max-w-md mb-6">
        Comece criando seu primeiro projeto de design com IA. Transforme suas ideias
        em imagens incríveis!
      </p>
      <button
        onClick={onCreateProject}
        className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
      >
        <Plus className="w-5 h-5" />
        Criar Primeiro Projeto
      </button>
    </div>
  );
}
