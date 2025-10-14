import { describe, it, expect } from '@jest/globals';
import type { User, Project, Version } from '../firestore';

/**
 * Unit tests for Firestore types and structure validation
 * Integration tests with Firebase will be done separately
 */

describe('Firestore Types', () => {
  describe('User type', () => {
    it('should have correct user structure', () => {
      const mockUser: User = {
        id: 'user123',
        email: 'test@example.com',
        name: 'Test User',
        displayName: 'Test',
        plan: 'free',
        credits: 100,
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date()
      };

      expect(mockUser.id).toBeDefined();
      expect(mockUser.email).toBeDefined();
      expect(mockUser.credits).toBeGreaterThanOrEqual(0);
    });

    it('should support all plan types', () => {
      const plans: Array<User['plan']> = ['free', 'starter', 'professional'];

      plans.forEach(plan => {
        const user: User = {
          id: '1',
          email: 'test@example.com',
          plan,
          credits: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        expect(user.plan).toBe(plan);
      });
    });

    it('should support all role types', () => {
      const roles: Array<User['role']> = ['owner', 'admin', 'user'];

      roles.forEach(role => {
        const user: User = {
          id: '1',
          email: 'test@example.com',
          plan: 'free',
          credits: 0,
          role,
          createdAt: new Date(),
          updatedAt: new Date()
        };
        expect(user.role).toBe(role);
      });
    });

    it('should support optional Stripe fields', () => {
      const user: User = {
        id: '1',
        email: 'test@example.com',
        plan: 'professional',
        credits: 1000,
        stripeCustomerId: 'cus_123',
        stripeSubscriptionId: 'sub_123',
        stripePriceId: 'price_123',
        stripeCurrentPeriodEnd: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      expect(user.stripeCustomerId).toBeDefined();
      expect(user.stripeSubscriptionId).toBeDefined();
    });
  });

  describe('Project type', () => {
    it('should have correct project structure', () => {
      const mockProject: Project = {
        id: 'project123',
        userId: 'user123',
        name: 'Test Project',
        isFavorite: false,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      expect(mockProject.id).toBeDefined();
      expect(mockProject.userId).toBeDefined();
      expect(mockProject.name).toBeDefined();
      expect(typeof mockProject.isFavorite).toBe('boolean');
      expect(typeof mockProject.isArchived).toBe('boolean');
    });

    it('should support optional thumbnail', () => {
      const project: Project = {
        id: '1',
        userId: '1',
        name: 'Test',
        thumbnail: 'https://example.com/thumb.png',
        isFavorite: true,
        isArchived: false,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      expect(project.thumbnail).toBeDefined();
    });
  });

  describe('Version type', () => {
    it('should have correct version structure', () => {
      const mockVersion: Version = {
        id: 'version123',
        projectId: 'project123',
        name: 'Version 1',
        imageUrl: 'https://example.com/image.png',
        createdAt: new Date()
      };

      expect(mockVersion.id).toBeDefined();
      expect(mockVersion.projectId).toBeDefined();
      expect(mockVersion.imageUrl).toBeDefined();
    });

    it('should support optional prompt and style', () => {
      const version: Version = {
        id: '1',
        projectId: '1',
        name: 'Modern Living Room',
        imageUrl: 'https://example.com/image.png',
        prompt: 'Create a modern living room',
        style: 'minimalist',
        createdAt: new Date()
      };

      expect(version.prompt).toBeDefined();
      expect(version.style).toBeDefined();
    });
  });

  describe('CreditTransaction type', () => {
    it('should have correct transaction structure', () => {
      const transaction = {
        id: 'tx123',
        userId: 'user123',
        amount: -10,
        type: 'generation' as const,
        description: 'Image generation',
        createdAt: new Date()
      };

      expect(transaction.amount).toBeLessThan(0);
      expect(transaction.type).toBe('generation');
    });

    it('should support all transaction types', () => {
      const types = ['purchase', 'generation', 'refund', 'subscription'] as const;

      types.forEach(type => {
        const transaction = {
          id: '1',
          userId: '1',
          amount: 100,
          type,
          createdAt: new Date()
        };
        expect(transaction.type).toBe(type);
      });
    });
  });
});
