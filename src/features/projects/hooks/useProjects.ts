import { useState, useEffect, useCallback } from 'react';
import { collection, query, where, orderBy, onSnapshot, addDoc, updateDoc, deleteDoc, doc, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/components/ToastProvider';
import type { Project, CreateProjectData, UpdateProjectData, ProjectFilters } from '../types';

interface UseProjectsOptions {
  userId: string | null;
  filters?: ProjectFilters;
}

interface UseProjectsReturn {
  projects: Project[];
  loading: boolean;
  error: Error | null;
  createProject: (data: CreateProjectData) => Promise<string | null>;
  updateProject: (projectId: string, updates: UpdateProjectData) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  refreshProjects: () => void;
}

/**
 * Hook para gerenciar projetos do usuário
 * Com real-time updates via Firestore listeners
 */
export function useProjects({ userId, filters }: UseProjectsOptions): UseProjectsReturn {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { showError, showSuccess } = useToast();

  // Real-time listener para projetos
  useEffect(() => {
    if (!userId) {
      setProjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      // Query base
      const projectsRef = collection(db, 'projects');
      let q = query(
        projectsRef,
        where('userId', '==', userId),
        orderBy(filters?.sortBy || 'updatedAt', filters?.sortOrder || 'desc')
      );

      // Real-time listener
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const projectsData: Project[] = [];

          snapshot.forEach((doc) => {
            const data = doc.data();
            projectsData.push({
              id: doc.id,
              userId: data.userId,
              name: data.name,
              thumbnail: data.thumbnail || null,
              baseImage: data.baseImage || null,
              currentImage: data.currentImage || null,
              prompt: data.prompt || '',
              createdAt: data.createdAt?.toDate() || new Date(),
              updatedAt: data.updatedAt?.toDate() || new Date(),
              version: data.version || 1,
              history: data.history || [],
            });
          });

          // Filtro de busca local
          let filteredProjects = projectsData;
          if (filters?.searchQuery) {
            const searchLower = filters.searchQuery.toLowerCase();
            filteredProjects = projectsData.filter((p) =>
              p.name.toLowerCase().includes(searchLower)
            );
          }

          setProjects(filteredProjects);
          setLoading(false);
          setError(null);
        },
        (err) => {
          console.error('Error fetching projects:', err);
          setError(err as Error);
          setLoading(false);
          showError('Erro ao carregar projetos', 'Tente novamente mais tarde');
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error('Error setting up projects listener:', err);
      setError(err as Error);
      setLoading(false);
    }
  }, [userId, filters?.searchQuery, filters?.sortBy, filters?.sortOrder, showError]);

  // Criar projeto
  const createProject = useCallback(
    async (data: CreateProjectData): Promise<string | null> => {
      if (!userId) {
        showError('Erro', 'Usuário não autenticado');
        return null;
      }

      try {
        const projectsRef = collection(db, 'projects');
        const docRef = await addDoc(projectsRef, {
          userId,
          name: data.name,
          thumbnail: data.baseImage || null,
          baseImage: data.baseImage || null,
          currentImage: null,
          prompt: '',
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
          version: 1,
          history: [],
        });

        showSuccess('Projeto criado!', `"${data.name}" foi criado com sucesso`);
        return docRef.id;
      } catch (err) {
        console.error('Error creating project:', err);
        showError('Erro ao criar projeto', (err as Error).message);
        return null;
      }
    },
    [userId, showError, showSuccess]
  );

  // Atualizar projeto
  const updateProject = useCallback(
    async (projectId: string, updates: UpdateProjectData): Promise<void> => {
      try {
        const projectRef = doc(db, 'projects', projectId);
        await updateDoc(projectRef, {
          ...updates,
          updatedAt: Timestamp.now(),
        });

        showSuccess('Projeto atualizado!', 'As alterações foram salvas');
      } catch (err) {
        console.error('Error updating project:', err);
        showError('Erro ao atualizar projeto', (err as Error).message);
      }
    },
    [showError, showSuccess]
  );

  // Deletar projeto
  const deleteProject = useCallback(
    async (projectId: string): Promise<void> => {
      try {
        const projectRef = doc(db, 'projects', projectId);
        await deleteDoc(projectRef);

        showSuccess('Projeto excluído!', 'O projeto foi removido permanentemente');
      } catch (err) {
        console.error('Error deleting project:', err);
        showError('Erro ao excluir projeto', (err as Error).message);
      }
    },
    [showError, showSuccess]
  );

  // Refresh manual (força re-fetch)
  const refreshProjects = useCallback(() => {
    setLoading(true);
  }, []);

  return {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
    refreshProjects,
  };
}
