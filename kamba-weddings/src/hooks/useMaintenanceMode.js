import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/config';

/**
 * Hook to check if the system is in maintenance mode
 * Listens to real-time updates of system settings
 *
 * @returns {Object} { isMaintenanceMode, loading, error }
 */
export const useMaintenanceMode = () => {
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Set up real-time listener for system settings
    const unsubscribe = onSnapshot(
      doc(db, 'admin', 'systemSettings'),
      (docSnapshot) => {
        try {
          if (docSnapshot.exists()) {
            const data = docSnapshot.data();
            setIsMaintenanceMode(data?.general?.maintenanceMode || false);
          } else {
            // If document doesn't exist, assume not in maintenance mode
            setIsMaintenanceMode(false);
          }
          setError(null);
        } catch (err) {
          console.error('Error reading maintenance mode:', err);
          setError(err.message);
          // Default to not in maintenance mode on error
          setIsMaintenanceMode(false);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error('Error listening to maintenance mode:', err);
        setError(err.message);
        setIsMaintenanceMode(false);
        setLoading(false);
      }
    );

    // Cleanup listener on unmount
    return () => unsubscribe();
  }, []);

  return { isMaintenanceMode, loading, error };
};
