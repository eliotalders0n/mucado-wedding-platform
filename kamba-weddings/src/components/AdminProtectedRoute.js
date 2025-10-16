import React from 'react';
import { Navigate } from 'react-router-dom';
import { Box, Spinner, Center, Text, VStack, Button } from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';
import { useRBAC } from '../contexts/RBACContext';

const AdminProtectedRoute = ({ children, requiredPermission = null, requiredRole = null }) => {
  const { currentUser, loading: authLoading } = useAuth();
  const { hasPermission, hasRole, isAdmin, loading: rbacLoading } = useRBAC();

  if (authLoading || rbacLoading) {
    return (
      <Center h="100vh">
        <VStack spacing={4}>
          <Spinner size="xl" color="brand.gold" />
          <Text color="gray.600">Loading...</Text>
        </VStack>
      </Center>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Check if user is at least an admin
  if (!isAdmin()) {
    return (
      <Center h="100vh" bg="gray.50">
        <VStack spacing={6} p={8} bg="white" borderRadius="lg" shadow="lg" maxW="md">
          <Box textAlign="center">
            <Text fontSize="6xl" mb={4}>🔒</Text>
            <Text fontSize="2xl" fontWeight="bold" mb={2}>Access Denied</Text>
            <Text color="gray.600" mb={6}>
              You don't have permission to access the admin panel.
            </Text>
          </Box>
          <Button
            as="a"
            href="/planning"
            colorScheme="brand"
            size="lg"
          >
            Go to Planning Dashboard
          </Button>
        </VStack>
      </Center>
    );
  }

  // Check for specific permission if required
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return (
      <Center h="100vh" bg="gray.50">
        <VStack spacing={6} p={8} bg="white" borderRadius="lg" shadow="lg" maxW="md">
          <Box textAlign="center">
            <Text fontSize="6xl" mb={4}>⚠️</Text>
            <Text fontSize="2xl" fontWeight="bold" mb={2}>Insufficient Permissions</Text>
            <Text color="gray.600" mb={6}>
              You don't have the required permission to access this page.
            </Text>
          </Box>
          <Button
            as="a"
            href="/admin"
            colorScheme="brand"
            size="lg"
          >
            Go to Admin Dashboard
          </Button>
        </VStack>
      </Center>
    );
  }

  // Check for specific role if required
  if (requiredRole && !hasRole(requiredRole)) {
    return (
      <Center h="100vh" bg="gray.50">
        <VStack spacing={6} p={8} bg="white" borderRadius="lg" shadow="lg" maxW="md">
          <Box textAlign="center">
            <Text fontSize="6xl" mb={4}>⚠️</Text>
            <Text fontSize="2xl" fontWeight="bold" mb={2}>Insufficient Role</Text>
            <Text color="gray.600" mb={6}>
              You don't have the required role to access this page.
            </Text>
          </Box>
          <Button
            as="a"
            href="/admin"
            colorScheme="brand"
            size="lg"
          >
            Go to Admin Dashboard
          </Button>
        </VStack>
      </Center>
    );
  }

  return children;
};

export default AdminProtectedRoute;
