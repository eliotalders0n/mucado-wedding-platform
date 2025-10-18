import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from '../contexts/AuthContext';
import { useMaintenanceMode } from '../hooks/useMaintenanceMode';
import { Box, Spinner, VStack, Text } from '@chakra-ui/react';

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  const { isMaintenanceMode, loading: maintenanceLoading } = useMaintenanceMode();
  const [userRole, setUserRole] = useState(null);
  const [roleLoading, setRoleLoading] = useState(true);

  // Fetch user role
  useEffect(() => {
    const fetchUserRole = async () => {
      if (!currentUser) {
        setRoleLoading(false);
        return;
      }

      try {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          setUserRole(userDoc.data().role);
        }
      } catch (error) {
        console.error('Error fetching user role:', error);
      } finally {
        setRoleLoading(false);
      }
    };

    fetchUserRole();
  }, [currentUser]);

  // Show loading state while checking maintenance mode and user role
  if (maintenanceLoading || roleLoading) {
    return (
      <Box minH="100vh" display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text color="gray.600">Loading...</Text>
        </VStack>
      </Box>
    );
  }

  // Check if user is authenticated
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Check maintenance mode - only allow admins and superadmins
  if (isMaintenanceMode) {
    const isAdminOrSuperAdmin = userRole === 'admin' || userRole === 'superadmin';

    if (!isAdminOrSuperAdmin) {
      return <Navigate to="/maintenance" replace />;
    }
  }

  return children;
}
