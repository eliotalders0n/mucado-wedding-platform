import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

const DEFAULT_GUEST_PERMISSIONS = [
  'portal.access',
  'photos.view',
  'photos.upload',
  'timeline.read',
  'guests.read'
];

/**
 * Hook to get real-time guest role permissions from systemRoles
 * Returns the permissions array for the 'guest' role
 */
export const useGuestRolePermissions = () => {
  const [guestPermissions, setGuestPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    // Listen to only the guest document instead of entire collection
    const guestRoleRef = doc(db, 'systemRoles', 'guest');

    const unsubscribe = onSnapshot(
      guestRoleRef,
      (docSnapshot) => {
        if (!mounted) return;

        if (docSnapshot.exists()) {
          const guestRole = docSnapshot.data();
          if (guestRole && guestRole.permissions) {
            setGuestPermissions(guestRole.permissions);
          } else {
            setGuestPermissions(DEFAULT_GUEST_PERMISSIONS);
          }
        } else {
          // Guest role document doesn't exist, use defaults
          setGuestPermissions(DEFAULT_GUEST_PERMISSIONS);
        }
        setLoading(false);
      },
      (error) => {
        if (!mounted) return;
        console.error('Error loading guest role permissions:', error);
        // Fallback to default permissions on error
        setGuestPermissions(DEFAULT_GUEST_PERMISSIONS);
        setLoading(false);
      }
    );

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  /**
   * Check if guest role has a specific permission
   * @param {string} permission - Permission to check (e.g., 'timeline.read')
   * @returns {boolean}
   */
  const hasPermission = (permission) => {
    if (!permission) return true;

    // Check for wildcard permission
    if (guestPermissions.includes('*')) return true;

    // Check for exact permission
    if (guestPermissions.includes(permission)) return true;

    // Check for category wildcard (e.g., 'timeline.*' matches 'timeline.read')
    const [category] = permission.split('.');
    if (guestPermissions.includes(`${category}.*`)) return true;

    return false;
  };

  return {
    guestPermissions,
    hasPermission,
    loading
  };
};

export default useGuestRolePermissions;
