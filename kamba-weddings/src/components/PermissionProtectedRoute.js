import React from 'react';
import { Navigate } from 'react-router-dom';
import { Box, Spinner, Center, VStack, Text } from '@chakra-ui/react';
import { useAuth } from '../contexts/AuthContext';
import { useRBAC } from '../contexts/RBACContext';
import Unauthorized from '../pages/Error/Unauthorized';
import Forbidden from '../pages/Error/Forbidden';

/**
 * PermissionProtectedRoute - A flexible route protection component using RBAC
 *
 * Usage Examples:
 *
 * 1. Require authentication only:
 *    <PermissionProtectedRoute>
 *      <YourComponent />
 *    </PermissionProtectedRoute>
 *
 * 2. Require specific permission:
 *    <PermissionProtectedRoute requiredPermission="users.write">
 *      <UserManagement />
 *    </PermissionProtectedRoute>
 *
 * 3. Require specific role:
 *    <PermissionProtectedRoute requiredRole="admin">
 *      <AdminPanel />
 *    </PermissionProtectedRoute>
 *
 * 4. Require any of multiple permissions:
 *    <PermissionProtectedRoute requiredPermissions={["users.read", "users.write"]}>
 *      <UserList />
 *    </PermissionProtectedRoute>
 *
 * 5. Require all permissions:
 *    <PermissionProtectedRoute
 *      requiredPermissions={["users.read", "users.write"]}
 *      requireAllPermissions={true}
 *    >
 *      <UserEditor />
 *    </PermissionProtectedRoute>
 *
 * 6. Custom redirect:
 *    <PermissionProtectedRoute
 *      requiredPermission="admin.access"
 *      redirectTo="/dashboard"
 *    >
 *      <AdminSettings />
 *    </PermissionProtectedRoute>
 */
const PermissionProtectedRoute = ({
  children,
  requiredPermission = null,
  requiredPermissions = null,
  requireAllPermissions = false,
  requiredRole = null,
  requiredRoles = null,
  redirectTo = null,
  customMessage = null,
  fallback = null,
}) => {
  const { currentUser, loading: authLoading } = useAuth();
  const {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    hasAnyRole,
    loading: rbacLoading,
  } = useRBAC();

  // Show loading state while auth or RBAC is loading
  if (authLoading || rbacLoading) {
    return (
      <Center h="100vh">
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text color="gray.600" fontSize="lg">
            Loading permissions...
          </Text>
        </VStack>
      </Center>
    );
  }

  // Check authentication
  if (!currentUser) {
    if (redirectTo) {
      return <Navigate to={redirectTo} replace />;
    }
    if (fallback) {
      return fallback;
    }
    return <Unauthorized />;
  }

  // Check single permission
  if (requiredPermission && !hasPermission(requiredPermission)) {
    if (redirectTo) {
      return <Navigate to={redirectTo} replace />;
    }
    if (fallback) {
      return fallback;
    }
    return (
      <Forbidden
        requiredPermission={requiredPermission}
        message={customMessage}
      />
    );
  }

  // Check multiple permissions
  if (requiredPermissions && requiredPermissions.length > 0) {
    const hasAccess = requireAllPermissions
      ? hasAllPermissions(requiredPermissions)
      : hasAnyPermission(requiredPermissions);

    if (!hasAccess) {
      if (redirectTo) {
        return <Navigate to={redirectTo} replace />;
      }
      if (fallback) {
        return fallback;
      }
      return (
        <Forbidden
          requiredPermission={requireAllPermissions
            ? `All of: ${requiredPermissions.join(', ')}`
            : `Any of: ${requiredPermissions.join(', ')}`
          }
          message={customMessage}
        />
      );
    }
  }

  // Check single role
  if (requiredRole && !hasRole(requiredRole)) {
    if (redirectTo) {
      return <Navigate to={redirectTo} replace />;
    }
    if (fallback) {
      return fallback;
    }
    return (
      <Forbidden
        requiredRole={requiredRole}
        message={customMessage}
      />
    );
  }

  // Check multiple roles
  if (requiredRoles && requiredRoles.length > 0) {
    if (!hasAnyRole(requiredRoles)) {
      if (redirectTo) {
        return <Navigate to={redirectTo} replace />;
      }
      if (fallback) {
        return fallback;
      }
      return (
        <Forbidden
          requiredRole={`Any of: ${requiredRoles.join(', ')}`}
          message={customMessage}
        />
      );
    }
  }

  // All checks passed, render children
  return children;
};

export default PermissionProtectedRoute;
