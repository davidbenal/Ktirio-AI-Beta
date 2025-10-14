/**
 * Barrel export for all lib modules
 * Allows importing from a single location:
 * import { auth, db, uploadImage } from '@/lib'
 */

// Firebase instances
export { auth, db, storage, default as firebaseApp } from './firebase';

// Firestore operations
export {
  getUserByEmail,
  getUserById,
  createUser,
  updateUser,
  updateUserProfile,
  getUserProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  getProjectVersions,
  createVersion,
  deductCredits,
  addCredits,
  getCreditHistory,
  type User,
  type Project,
  type Version,
  type CreditTransaction
} from './firestore';

// Firestore credits (if different from main firestore)
export * from './firestore-credits';

// Storage operations
export * from './storage';

// Stripe operations
export * from './stripe';
