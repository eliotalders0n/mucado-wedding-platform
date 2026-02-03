import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './AuthContext';
import { getSystemRoles, DEFAULT_ROLES } from '../firebase/roleManagement';

const RBACContext = createContext();

export const useRBAC = () => {
  const context = useContext(RBACContext);
  if (!context) {
    throw new Error('useRBAC must be used within RBACProvider');
  }
  return context;
};

// Export DEFAULT_ROLES from roleManagement for backwards compatibility
export const ROLES = DEFAULT_ROLES;

// Permission categories for better organization
export const PERMISSION_CATEGORIES = {
  dashboard: {
    label: 'Dashboard Access',
    permissions: ['dashboard.view', 'dashboard.manage']
  },
  users: {
    label: 'User Management',
    permissions: ['users.read', 'users.write', 'users.delete', 'users.activate', 'users.deactivate']
  },
  weddings: {
    label: 'Wedding Management',
    permissions: ['weddings.read', 'weddings.write', 'weddings.delete', 'weddings.approve']
  },
  photos: {
    label: 'Photo Management',
    permissions: ['photos.read', 'photos.write', 'photos.delete', 'photos.moderate']
  },
  guests: {
    label: 'Guest Management',
    permissions: ['guests.read', 'guests.write', 'guests.delete', 'guests.import', 'guests.export']
  },
  invitations: {
    label: 'Invitation Management',
    permissions: ['invitations.read', 'invitations.write', 'invitations.delete', 'invitations.send', 'invitations.track']
  },
  timeline: {
    label: 'Timeline Management',
    permissions: ['timeline.read', 'timeline.write', 'timeline.delete', 'timeline.publish']
  },
  budget: {
    label: 'Budget Management',
    permissions: ['budget.read', 'budget.write', 'budget.delete', 'budget.approve']
  },
  tasks: {
    label: 'Task Management',
    permissions: ['tasks.read', 'tasks.write', 'tasks.delete', 'tasks.assign']
  },
  vendors: {
    label: 'Vendor Management',
    permissions: ['vendors.read', 'vendors.write', 'vendors.delete', 'vendors.approve']
  },
  finance: {
    label: 'Finance Management',
    permissions: ['finance.read', 'finance.write', 'finance.manage', 'finance.export']
  },
  content: {
    label: 'Content Review',
    permissions: ['content.read', 'content.review', 'content.approve', 'content.reject', 'content.delete']
  },
  qr: {
    label: 'QR Code Management',
    permissions: ['qr.generate', 'qr.manage', 'qr.download']
  },
  portal: {
    label: 'Guest Portal Management',
    permissions: ['portal.read', 'portal.configure', 'portal.manage']
  },
  analytics: {
    label: 'Analytics & Insights',
    permissions: ['analytics.view', 'analytics.export', 'analytics.manage']
  },
  settings: {
    label: 'System Settings',
    permissions: ['settings.read', 'settings.write']
  },
  roles: {
    label: 'Role Management',
    permissions: ['roles.manage']
  },
  reports: {
    label: 'Reports & Analytics',
    permissions: ['reports.read', 'reports.generate', 'reports.export']
  }
};

export const RBACProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [userRole, setUserRole] = useState(null);
  const [userPermissions, setUserPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [systemRoles, setSystemRoles] = useState(DEFAULT_ROLES);
  const [rolesLoading, setRolesLoading] = useState(true);

  // Load system roles from Firestore with real-time updates
  useEffect(() => {
    let mounted = true;
    let unsubscribe = null;

    const setupListener = async () => {
      try {
        if (!mounted) return;
        setRolesLoading(true);

        // Set up real-time listener for system roles
        const rolesRef = collection(db, 'systemRoles');
        unsubscribe = onSnapshot(
          rolesRef,
          (querySnapshot) => {
            if (!mounted) return;

            try {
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

              // If no roles found in Firestore, use default roles
              if (Object.keys(roles).length === 0) {
                setSystemRoles(DEFAULT_ROLES);
              } else {
                setSystemRoles(roles);
              }
              setRolesLoading(false);
            } catch (err) {
              console.error('Error processing roles:', err);
              if (mounted) {
                setSystemRoles(DEFAULT_ROLES);
                setRolesLoading(false);
              }
            }
          },
          (error) => {
            if (!mounted) return;
            console.error('Error loading system roles:', error);
            // Use default roles as fallback
            setSystemRoles(DEFAULT_ROLES);
            setRolesLoading(false);
          }
        );
      } catch (err) {
        console.error('Error setting up roles listener:', err);
        if (mounted) {
          setSystemRoles(DEFAULT_ROLES);
          setRolesLoading(false);
        }
      }
    };

    setupListener();

    // Cleanup listener on unmount
    return () => {
      mounted = false;
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (err) {
          console.error('Error unsubscribing from roles:', err);
        }
      }
    };
  }, []);

  // Load user role with real-time updates
  useEffect(() => {
    let mounted = true;
    let unsubscribe = null;
    let setupTimeoutId = null;

    const setupUserListener = () => {
      try {
        if (!currentUser) {
          if (mounted) {
            setUserRole(null);
            setUserPermissions([]);
            setLoading(false);
          }
          return;
        }

        // Wait for system roles to load before loading user permissions
        if (rolesLoading) {
          // Keep loading state true while waiting for roles
          return;
        }

        if (!mounted) return;

        // Add a small delay to prevent rapid subscription/unsubscription cycles
        // that can cause Firestore internal state errors
        setupTimeoutId = setTimeout(() => {
          if (!mounted) return;

          try {
            // Set up real-time listener for user document
            const userRef = doc(db, 'users', currentUser.uid);
            unsubscribe = onSnapshot(
              userRef,
              (userDoc) => {
                if (!mounted) return;

                try {
                  if (userDoc.exists()) {
                    const userData = userDoc.data();
                    const role = userData.role || 'couple';
                    setUserRole(role);
                  } else {
                    // Default to couple role if user document doesn't exist
                    setUserRole('couple');
                  }
                  setLoading(false);
                } catch (err) {
                  console.error('Error processing user data:', err);
                  if (mounted) {
                    setUserRole('couple');
                    setLoading(false);
                  }
                }
              },
              (error) => {
                if (!mounted) return;
                console.error('Error loading user role:', error);
                setUserRole('couple');
                setLoading(false);
              }
            );
          } catch (err) {
            console.error('Error setting up user listener:', err);
            if (mounted) {
              setUserRole('couple');
              setLoading(false);
            }
          }
        }, 100);
      } catch (err) {
        console.error('Error in setupUserListener:', err);
        if (mounted) {
          setUserRole('couple');
          setLoading(false);
        }
      }
    };

    setupUserListener();

    // Cleanup listener on unmount
    return () => {
      mounted = false;
      if (setupTimeoutId) {
        clearTimeout(setupTimeoutId);
      }
      if (unsubscribe) {
        try {
          unsubscribe();
        } catch (err) {
          console.error('Error unsubscribing from user:', err);
        }
      }
    };
  }, [currentUser, rolesLoading]);

  // Update permissions when role or systemRoles change
  useEffect(() => {
    if (!userRole) {
      setUserPermissions([]);
      return;
    }

    // Get permissions for role from systemRoles (Firestore)
    const roleConfig = systemRoles[userRole];
    if (roleConfig) {
      setUserPermissions(roleConfig.permissions);
    } else {
      // Fallback to default role permissions
      setUserPermissions(DEFAULT_ROLES[userRole]?.permissions || DEFAULT_ROLES.couple.permissions);
    }
  }, [userRole, systemRoles]);

  // Check if user has a specific permission
  const hasPermission = (permission) => {
    if (!userRole) return false;

    // Super admin has all permissions
    if (userPermissions.includes('*')) return true;

    // Check for exact permission
    if (userPermissions.includes(permission)) return true;

    // Check for wildcard permission (e.g., 'users.*' matches 'users.read')
    const wildcardPermission = permission.split('.')[0] + '.*';
    if (userPermissions.includes(wildcardPermission)) return true;

    return false;
  };

  // Check if user has any of the specified permissions
  const hasAnyPermission = (permissions) => {
    return permissions.some(permission => hasPermission(permission));
  };

  // Check if user has all of the specified permissions
  const hasAllPermissions = (permissions) => {
    return permissions.every(permission => hasPermission(permission));
  };

  // Check if user has a specific role
  const hasRole = (role) => {
    return userRole === role;
  };

  // Check if user has any of the specified roles
  const hasAnyRole = (roles) => {
    return roles.includes(userRole);
  };

  // Check if user is admin (admin or superadmin)
  const isAdmin = () => {
    return hasAnyRole(['admin', 'superadmin']);
  };

  // Check if user is super admin
  const isSuperAdmin = () => {
    return hasRole('superadmin');
  };

  // Refresh system roles from Firestore
  const refreshSystemRoles = async () => {
    try {
      const roles = await getSystemRoles();
      setSystemRoles(roles);

      // Reload user permissions with new roles
      if (currentUser && userRole) {
        const roleConfig = roles[userRole];
        if (roleConfig) {
          setUserPermissions(roleConfig.permissions);
        }
      }

      return { success: true };
    } catch (error) {
      console.error('Error refreshing system roles:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    userRole,
    userPermissions,
    loading,
    rolesLoading,
    systemRoles,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    hasAnyRole,
    isAdmin,
    isSuperAdmin,
    refreshSystemRoles,
    ROLES: systemRoles, // Use dynamic roles from Firestore
    PERMISSION_CATEGORIES
  };

  return (
    <RBACContext.Provider value={value}>
      {children}
    </RBACContext.Provider>
  );
};
