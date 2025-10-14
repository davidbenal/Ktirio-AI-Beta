import { useState } from 'react';
import { Plus, Search, Loader2 } from 'lucide-react';
import { useFirebaseUser } from '@/hooks/useFirebaseUser';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from './ProjectCard';
import EmptyStateGallery from './EmptyStateGallery';
import DeleteProjectModal from './DeleteProjectModal';
import type { ProjectFilters } from '../types';

interface ProjectsGalleryProps {
  onOpenProject: (projectId: string) => void;
  onCreateProject: () => void;
}

/**
 * Gallery principal de projetos
 * Inclui busca, grid de cards, estados de loading/empty
 */
export default function ProjectsGallery({
  onOpenProject,
  onCreateProject,
}: ProjectsGalleryProps) {
  const { user } = useFirebaseUser();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters] = useState<ProjectFilters>({
    sortBy: 'updatedAt',
    sortOrder: 'desc',
  });

  // Hook de projetos com real-time updates
  const { projects, loading, deleteProject } = useProjects({
    userId: user?.uid || null,
    filters: {
      ...filters,
      searchQuery,
    },
  });

  // Estado do modal de delete
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    projectId: string;
    projectName: string;
  }>({
    isOpen: false,
    projectId: '',
    projectName: '',
  });

  // Handler para abrir modal de delete
  const handleDeleteClick = (projectId: string) => {
    const project = projects.find((p) => p.id === projectId);
    if (project) {
      setDeleteModal({
        isOpen: true,
        projectId,
        projectName: project.name,
      });
    }
  };

  // Handler para confirmar delete
  const handleConfirmDelete = async () => {
    await deleteProject(deleteModal.projectId);
    setDeleteModal({ isOpen: false, projectId: '', projectName: '' });
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex-1 max-w-md">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Meus Projetos</h1>
            <p className="text-sm text-gray-600">
              {loading ? 'Carregando...' : `${projects.length} ${projects.length === 1 ? 'projeto' : 'projetos'}`}
            </p>
          </div>

          {/* Botão Criar Projeto */}
          <button
            onClick={onCreateProject}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Novo Projeto
          </button>
        </div>

        {/* Barra de Busca */}
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar projetos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50 p-6">
        {loading ? (
          // Loading state
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-12 h-12 text-purple-600 animate-spin mb-4" />
            <p className="text-sm text-gray-600">Carregando projetos...</p>
          </div>
        ) : projects.length === 0 ? (
          // Empty state
          <EmptyStateGallery
            hasSearchQuery={searchQuery.length > 0}
            onCreateProject={onCreateProject}
          />
        ) : (
          // Grid de projetos
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={onOpenProject}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteProjectModal
        isOpen={deleteModal.isOpen}
        projectName={deleteModal.projectName}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteModal({ isOpen: false, projectId: '', projectName: '' })}
      />
    </div>
  );
}
