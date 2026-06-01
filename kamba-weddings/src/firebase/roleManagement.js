import { doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, query, where, getDocs, writeBatch } from 'firebase/firestore';
import { db } from './config';

// Default role definitions (used for initialization)
export const DEFAULT_ROLES = {
  superadmin: {
    name: 'Super Admin',
    permissions: ['*'],
    description: 'Full system access and control',
    locked: true // Cannot be modified
  },
  admin: {
    name: 'Admin',
    permissions: [
      // Dashboard
      'dashboard.view',
      'dashboard.manage',
      // User Management
      'users.read',
      'users.write',
      'users.delete',
      'users.activate',
      'users.deactivate',
      // Event Management (permission ids retain legacy names)
      'weddings.read',
      'weddings.write',
      'weddings.delete',
      'weddings.approve',
      // Photo Management
      'photos.read',
      'photos.write',
      'photos.delete',
      'photos.moderate',
      // Guest Management
      'guests.read',
      'guests.write',
      'guests.delete',
      'guests.import',
      'guests.export',
      // Invitation Management
      'invitations.read',
      'invitations.write',
      'invitations.delete',
      'invitations.send',
      'invitations.track',
      // Timeline Management
      'timeline.read',
      'timeline.write',
      'timeline.delete',
      'timeline.publish',
      // Budget Management
      'budget.read',
      'budget.write',
      'budget.delete',
      // Task Management
      'tasks.read',
      'tasks.write',
      'tasks.delete',
      'tasks.assign',
      // Vendor Management
      'vendors.read',
      'vendors.write',
      'vendors.delete',
      'vendors.approve',
      // Finance Management
      'finance.read',
      'finance.write',
      'finance.export',
      // Content Review
      'content.read',
      'content.review',
      'content.approve',
      'content.reject',
      'content.delete',
      // QR Code Management
      'qr.generate',
      'qr.manage',
      'qr.download',
      // Portal Management
      'portal.read',
      'portal.configure',
      'portal.manage',
      // Analytics
      'analytics.view',
      'analytics.export',
      // Settings
      'settings.read',
      // Reports
      'reports.read',
      'reports.generate',
      'reports.export'
    ],
    description: 'Manage users, events, and system content',
    locked: false
  },
  couple: {
    name: 'Event Owner',
    permissions: [
      // Own Event Management (permission ids retain legacy names)
      'weddings.read.own',
      'weddings.write.own',
      // Own Guest Management
      'guests.read.own',
      'guests.write.own',
      'guests.delete.own',
      'guests.import.own',
      'guests.export.own',
      // Own Invitation Management
      'invitations.read.own',
      'invitations.write.own',
      'invitations.delete.own',
      'invitations.send.own',
      'invitations.track.own',
      // Own Timeline Management
      'timeline.read.own',
      'timeline.write.own',
      'timeline.delete.own',
      'timeline.publish.own',
      // Own Photo Management
      'photos.read.own',
      'photos.write.own',
      'photos.delete.own',
      // Own Budget Management
      'budget.read.own',
      'budget.write.own',
      'budget.delete.own',
      // Own Task Management
      'tasks.read.own',
      'tasks.write.own',
      'tasks.delete.own',
      'tasks.assign.own',
      // Own QR Code Management
      'qr.generate.own',
      'qr.download.own',
      // Own Portal Configuration
      'portal.read.own',
      'portal.configure.own',
      // Own Analytics
      'analytics.view.own'
    ],
    description: 'Manage own event(s)',
    locked: false
  },
  guest: {
    name: 'Guest',
    permissions: [
      'portal.access',
      'photos.view',
      'photos.upload',
      'timeline.read',
      'guests.read'
    ],
    description: 'Access guest portal features',
    locked: false
  },
  vendor: {
    name: 'Vendor',
    permissions: [
      // Assigned Event Access (permission ids retain legacy names)
      'weddings.read.assigned',
      'guests.read.assigned',
      'photos.read.assigned',
      'tasks.read.assigned',
      'tasks.write.assigned',
      // Own Bookings
      'bookings.read.own',
      'bookings.write.own',
      // Own Profile
      'vendors.read.own',
      'vendors.write.own'
    ],
    description: 'Manage assigned events and bookings',
    locked: false
  }
};

/**
 * Initialize system roles in Firestore
 * This should be run once to migrate hardcoded roles to Firestore
 * @returns {Promise<void>}
 */
export const initializeSystemRoles = async () => {
  try {
    const batch = writeBatch(db);

    Object.entries(DEFAULT_ROLES).forEach(([roleId, roleData]) => {
      const roleRef = doc(db, 'systemRoles', roleId);
      batch.set(roleRef, {
        ...roleData,
        roleId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    });

    await batch.commit();
    return { success: true, message: 'System roles initialized successfully' };
  } catch (error) {
    console.error('Error initializing system roles:', error);
    throw error;
  }
};

/**
 * Update existing system roles with new permissions (migration)
 * This intelligently merges new permissions while preserving custom changes
 * - Locked roles (superadmin): Updates completely from defaults
 * - Unlocked roles: Only adds NEW permissions, preserves existing custom permissions
 * @returns {Promise<void>}
 */
export const migrateSystemRoles = async () => {
  try {
    // First, get existing roles from Firestore
    const rolesRef = collection(db, 'systemRoles');
    const existingRolesSnapshot = await getDocs(rolesRef);

    const existingRoles = {};
    existingRolesSnapshot.forEach((doc) => {
      existingRoles[doc.id] = doc.data();
    });

    const batch = writeBatch(db);

    Object.entries(DEFAULT_ROLES).forEach(([roleId, defaultRoleData]) => {
      const roleRef = doc(db, 'systemRoles', roleId);
      const existingRole = existingRoles[roleId];

      // If role doesn't exist or is locked, use defaults completely
      if (!existingRole || existingRole.locked === true || defaultRoleData.locked === true) {
        batch.set(roleRef, {
          name: defaultRoleData.name,
          permissions: defaultRoleData.permissions,
          description: defaultRoleData.description,
          locked: defaultRoleData.locked,
          roleId,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } else {
        // For unlocked roles with existing data, merge permissions intelligently
        const existingPermissions = new Set(existingRole.permissions || []);
        const defaultPermissions = new Set(defaultRoleData.permissions || []);

        // Add new permissions from defaults that don't exist in current role
        const mergedPermissions = Array.from(new Set([
          ...existingPermissions,
          ...defaultPermissions
        ]));

        batch.set(roleRef, {
          name: defaultRoleData.name, // Update name from defaults
          permissions: mergedPermissions, // Merged permissions
          description: defaultRoleData.description, // Update description from defaults
          locked: defaultRoleData.locked, // Update locked status
          roleId,
          updatedAt: serverTimestamp()
        }, { merge: true });
      }
    });

    await batch.commit();
    return { success: true, message: 'System roles migrated successfully - custom permissions preserved' };
  } catch (error) {
    console.error('Error migrating system roles:', error);
    throw error;
  }
};

/**
 * Get all system roles from Firestore
 * @returns {Promise<object>} Object with role definitions
 */
export const getSystemRoles = async () => {
  try {
    const rolesRef = collection(db, 'systemRoles');
    const querySnapshot = await getDocs(rolesRef);

    const roles = {};
    querySnapshot.forEach((doc) => {
      const roleData = doc.data();
      roles[doc.id] = {
        name: roleData.name,
        permissions: roleData.permissions,
        description: roleData.description,
        locked: roleData.locked || false
      };
    });

    // If no roles found in Firestore, return default roles
    if (Object.keys(roles).length === 0) {
      return DEFAULT_ROLES;
    }

    return roles;
  } catch (error) {
    console.error('Error getting system roles:', error);
    // Return default roles as fallback
    return DEFAULT_ROLES;
  }
};

/**
 * Get a single system role from Firestore
 * @param {string} roleId - The role ID
 * @returns {Promise<object>} Role definition
 */
export const getSystemRole = async (roleId) => {
  try {
    const roleRef = doc(db, 'systemRoles', roleId);
    const roleDoc = await getDoc(roleRef);

    if (!roleDoc.exists()) {
      return DEFAULT_ROLES[roleId] || null;
    }

    const roleData = roleDoc.data();
    return {
      name: roleData.name,
      permissions: roleData.permissions,
      description: roleData.description,
      locked: roleData.locked || false
    };
  } catch (error) {
    console.error('Error getting system role:', error);
    return DEFAULT_ROLES[roleId] || null;
  }
};

/**
 * Update a system role's permissions
 * @param {string} roleId - The role ID
 * @param {object} updates - Updates to apply (permissions, description, name)
 * @returns {Promise<void>}
 */
export const updateRolePermissions = async (roleId, updates) => {
  try {
    const roleRef = doc(db, 'systemRoles', roleId);
    const roleDoc = await getDoc(roleRef);

    if (!roleDoc.exists()) {
      throw new Error('Role not found');
    }

    const roleData = roleDoc.data();

    // Prevent modification of locked roles (like superadmin)
    if (roleData.locked) {
      throw new Error('This role is locked and cannot be modified');
    }

    // Validate permissions array
    if (updates.permissions && !Array.isArray(updates.permissions)) {
      throw new Error('Permissions must be an array');
    }

    await updateDoc(roleRef, {
      ...updates,
      updatedAt: serverTimestamp()
    });

    return { success: true, message: 'Role permissions updated successfully' };
  } catch (error) {
    console.error('Error updating role permissions:', error);
    throw error;
  }
};

/**
 * Check if system roles are initialized in Firestore
 * @returns {Promise<boolean>}
 */
export const areRolesInitialized = async () => {
  try {
    const rolesRef = collection(db, 'systemRoles');
    const querySnapshot = await getDocs(rolesRef);
    return !querySnapshot.empty;
  } catch (error) {
    console.error('Error checking if roles are initialized:', error);
    return false;
  }
};

/**
 * Update a user's role
 * @param {string} userId - The user's ID
 * @param {string} newRole - The new role to assign (superadmin, admin, couple, vendor, guest)
 * @returns {Promise<void>}
 */
export const updateUserRole = async (userId, newRole) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      throw new Error('User not found');
    }

    await updateDoc(userRef, {
      role: newRole,
      updatedAt: serverTimestamp()
    });

    return { success: true, message: 'User role updated successfully' };
  } catch (error) {
    console.error('Error updating user role:', error);
    throw error;
  }
};

/**
 * Get a user's role
 * @param {string} userId - The user's ID
 * @returns {Promise<string>} The user's role
 */
export const getUserRole = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);

    if (!userDoc.exists()) {
      return 'couple'; // Default role
    }

    return userDoc.data().role || 'couple';
  } catch (error) {
    console.error('Error getting user role:', error);
    return 'couple';
  }
};

/**
 * Check if a user has a specific role
 * @param {string} userId - The user's ID
 * @param {string} role - The role to check
 * @returns {Promise<boolean>}
 */
export const userHasRole = async (userId, role) => {
  try {
    const userRole = await getUserRole(userId);
    return userRole === role;
  } catch (error) {
    console.error('Error checking user role:', error);
    return false;
  }
};

/**
 * Get all users
 * @returns {Promise<Array>} Array of all users
 */
export const getAllUsers = async () => {
  try {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);

    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return users;
  } catch (error) {
    console.error('Error getting all users:', error);
    return [];
  }
};

/**
 * Get all users with a specific role
 * @param {string} role - The role to filter by
 * @returns {Promise<Array>} Array of users with the specified role
 */
export const getUsersByRole = async (role) => {
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('role', '==', role));
    const querySnapshot = await getDocs(q);

    const users = [];
    querySnapshot.forEach((doc) => {
      users.push({
        id: doc.id,
        ...doc.data()
      });
    });

    return users;
  } catch (error) {
    console.error('Error getting users by role:', error);
    return [];
  }
};

/**
 * Initialize a user document with a default role (used during registration)
 * @param {string} userId - The user's ID
 * @param {string} email - The user's email
 * @param {object} additionalData - Additional user data
 * @returns {Promise<void>}
 */
export const initializeUserWithRole = async (userId, email, additionalData = {}) => {
  try {
    const userRef = doc(db, 'users', userId);

    await setDoc(userRef, {
      email,
      role: 'couple', // Default role
      status: 'active',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastLoginAt: serverTimestamp(),
      ...additionalData
    });

    return { success: true, message: 'User initialized successfully' };
  } catch (error) {
    console.error('Error initializing user:', error);
    throw error;
  }
};

/**
 * Bulk update roles for multiple users
 * @param {Array<{userId: string, role: string}>} updates - Array of user ID and role pairs
 * @returns {Promise<{success: number, failed: number, errors: Array}>}
 */
export const bulkUpdateUserRoles = async (updates) => {
  const results = {
    success: 0,
    failed: 0,
    errors: []
  };

  for (const update of updates) {
    try {
      await updateUserRole(update.userId, update.role);
      results.success++;
    } catch (error) {
      results.failed++;
      results.errors.push({
        userId: update.userId,
        error: error.message
      });
    }
  }

  return results;
};

/**
 * Get role statistics
 * @returns {Promise<object>} Object with role counts
 */
export const getRoleStatistics = async () => {
  try {
    const usersRef = collection(db, 'users');
    const querySnapshot = await getDocs(usersRef);

    const stats = {
      total: 0,
      superadmin: 0,
      admin: 0,
      couple: 0,
      vendor: 0,
      guest: 0,
      undefined: 0
    };

    querySnapshot.forEach((doc) => {
      const userData = doc.data();
      const role = userData.role || 'undefined';
      stats.total++;
      if (stats.hasOwnProperty(role)) {
        stats[role]++;
      } else {
        stats.undefined++;
      }
    });

    return stats;
  } catch (error) {
    console.error('Error getting role statistics:', error);
    return {
      total: 0,
      superadmin: 0,
      admin: 0,
      couple: 0,
      vendor: 0,
      guest: 0,
      undefined: 0
    };
  }
};

/**
 * Validate if a role is valid
 * @param {string} role - The role to validate
 * @returns {boolean}
 */
export const isValidRole = (role) => {
  const validRoles = ['superadmin', 'admin', 'couple', 'vendor', 'guest'];
  return validRoles.includes(role);
};

export default {
  // Role definition functions
  initializeSystemRoles,
  migrateSystemRoles,
  getSystemRoles,
  getSystemRole,
  updateRolePermissions,
  areRolesInitialized,
  // User role functions
  updateUserRole,
  getUserRole,
  userHasRole,
  getAllUsers,
  getUsersByRole,
  initializeUserWithRole,
  bulkUpdateUserRoles,
  getRoleStatistics,
  isValidRole
};
