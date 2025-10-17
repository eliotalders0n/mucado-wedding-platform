import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Hook to get real-time guest role permissions from systemRoles
 * Returns the permissions array for the 'guest' role
 */
export const useGuestRolePermissions = () => {
  const [guestPermissions, setGuestPermissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Listen to systemRoles collection for real-time updates
    const rolesRef = collection(db, 'systemRoles');

    const unsubscribe = onSnapshot(rolesRef, (querySnapshot) => {
      let guestRole = null;

      querySnapshot.forEach((doc) => {
        if (doc.id === 'guest') {
          guestRole = doc.data();
        }
      });

      if (guestRole && guestRole.permissions) {
        setGuestPermissions(guestRole.permissions);
      } else {
        // Fallback to default guest permissions if not found
        setGuestPermissions([
          'portal.access',
          'photos.view',
          'photos.upload',
          'timeline.read',
          'guests.read'
        ]);
      }

      setLoading(false);
    }, (error) => {
      console.error('Error loading guest role permissions:', error);
      // Fallback to default permissions on error
      setGuestPermissions([
        'portal.access',
        'photos.view',
        'photos.upload',
        'timeline.read',
        'guests.read'
      ]);
      setLoading(false);
    });

    return () => unsubscribe();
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
