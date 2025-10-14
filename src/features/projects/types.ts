/**
 * Projects Feature Types
 */

export interface Project {
  id: string;
  userId: string;
  name: string;
  thumbnail: string | null;
  baseImage: string | null;
  currentImage: string | null;
  prompt: string;
  createdAt: Date;
  updatedAt: Date;
  version: number;
  history: VersionHistory[];
}

export interface VersionHistory {
  id: string;
  imageUrl: string;
  prompt: string;
  createdAt: Date;
}

export interface CreateProjectData {
  name: string;
  baseImage?: string | null;
}

export interface UpdateProjectData {
  name?: string;
  thumbnail?: string | null;
  baseImage?: string | null;
  currentImage?: string | null;
  prompt?: string;
  version?: number;
  history?: VersionHistory[];
}

export interface ProjectFilters {
  searchQuery?: string;
  sortBy?: 'createdAt' | 'updatedAt' | 'name';
  sortOrder?: 'asc' | 'desc';
}

export type ProjectSortOption = 'newest' | 'oldest' | 'name';
