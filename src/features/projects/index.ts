/**
 * Projects Feature - Public API
 *
 * Sistema de gerenciamento de projetos do usuário
 * Inclui gallery, busca, CRUD e real-time updates
 */

// ========== COMPONENTS ==========
export { default as ProjectsGallery } from './components/ProjectsGallery';
export { default as ProjectCard } from './components/ProjectCard';
export { default as EmptyStateGallery } from './components/EmptyStateGallery';
export { default as DeleteProjectModal } from './components/DeleteProjectModal';

// ========== HOOKS ==========
export { useProjects } from './hooks/useProjects';

// ========== TYPES ==========
export type {
  Project,
  VersionHistory,
  CreateProjectData,
  UpdateProjectData,
  ProjectFilters,
  ProjectSortOption,
} from './types';
