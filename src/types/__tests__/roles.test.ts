import {
  UserRole,
  canViewFinancials,
  canManageUsers,
  canManageCoupons,
  canManageAdmins,
  canDeleteUsers,
  canEditCoupons,
  isAdmin
} from '../roles';

describe('User Roles', () => {
  describe('Role Constants', () => {
    it('should have correct role values', () => {
      expect(UserRole.OWNER).toBe('owner');
      expect(UserRole.ADMIN).toBe('admin');
      expect(UserRole.COLLABORATOR).toBe('collaborator');
      expect(UserRole.SUPPORT).toBe('support');
      expect(UserRole.USER).toBe('user');
    });
  });

  describe('canViewFinancials', () => {
    it('should allow admin to view financials', () => {
      expect(canViewFinancials('admin')).toBe(true);
    });

    it('should allow owner to view financials', () => {
      expect(canViewFinancials('owner')).toBe(true);
    });

    it('should not allow user to view financials', () => {
      expect(canViewFinancials('user')).toBe(false);
    });

    it('should not allow support to view financials', () => {
      expect(canViewFinancials('support')).toBe(false);
    });
  });

  describe('canManageUsers', () => {
    it('should allow admin to manage users', () => {
      expect(canManageUsers('admin')).toBe(true);
    });

    it('should allow owner to manage users', () => {
      expect(canManageUsers('owner')).toBe(true);
    });

    it('should allow support to manage users', () => {
      expect(canManageUsers('support')).toBe(true);
    });

    it('should not allow regular user to manage users', () => {
      expect(canManageUsers('user')).toBe(false);
    });
  });

  describe('canManageCoupons', () => {
    it('should allow admin to manage coupons', () => {
      expect(canManageCoupons('admin')).toBe(true);
    });

    it('should allow owner to manage coupons', () => {
      expect(canManageCoupons('owner')).toBe(true);
    });

    it('should not allow support to manage coupons', () => {
      expect(canManageCoupons('support')).toBe(false);
    });

    it('should not allow user to manage coupons', () => {
      expect(canManageCoupons('user')).toBe(false);
    });
  });

  describe('canManageAdmins', () => {
    it('should allow owner to manage admins', () => {
      expect(canManageAdmins('owner')).toBe(true);
    });

    it('should allow admin to manage admins', () => {
      expect(canManageAdmins('admin')).toBe(true);
    });

    it('should not allow support to manage admins', () => {
      expect(canManageAdmins('support')).toBe(false);
    });

    it('should not allow user to manage admins', () => {
      expect(canManageAdmins('user')).toBe(false);
    });
  });

  describe('canDeleteUsers', () => {
    it('should allow owner to delete users', () => {
      expect(canDeleteUsers('owner')).toBe(true);
    });

    it('should allow admin to delete users', () => {
      expect(canDeleteUsers('admin')).toBe(true);
    });

    it('should not allow support to delete users', () => {
      expect(canDeleteUsers('support')).toBe(false);
    });

    it('should not allow user to delete users', () => {
      expect(canDeleteUsers('user')).toBe(false);
    });
  });

  describe('canEditCoupons', () => {
    it('should allow admin to edit coupons', () => {
      expect(canEditCoupons('admin')).toBe(true);
    });

    it('should allow owner to edit coupons', () => {
      expect(canEditCoupons('owner')).toBe(true);
    });

    it('should not allow support to edit coupons', () => {
      expect(canEditCoupons('support')).toBe(false);
    });

    it('should not allow user to edit coupons', () => {
      expect(canEditCoupons('user')).toBe(false);
    });
  });

  describe('isAdmin', () => {
    it('should return true for admin role', () => {
      expect(isAdmin('admin')).toBe(true);
    });

    it('should return true for owner role', () => {
      expect(isAdmin('owner')).toBe(true);
    });

    it('should return false for support role', () => {
      expect(isAdmin('support')).toBe(false);
    });

    it('should return false for user role', () => {
      expect(isAdmin('user')).toBe(false);
    });

    it('should return false for collaborator role', () => {
      expect(isAdmin('collaborator')).toBe(false);
    });
  });
});
