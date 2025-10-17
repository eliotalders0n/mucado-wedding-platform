import React, { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Box, Center, VStack, Text, Button, Icon, Spinner, useColorModeValue } from '@chakra-ui/react';
import { FiLock, FiHome } from 'react-icons/fi';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { useGuestRolePermissions } from '../hooks/useGuestRolePermissions';
import { useMaintenanceMode } from '../hooks/useMaintenanceMode';

/**
 * GuestProtectedRoute - Protection for guest portal routes
 *
 * Checks:
 * 1. System maintenance mode (blocks all guest access)
 * 2. RBAC guest role permissions (from Role Management)
 * 3. Wedding portal settings (wedding-specific toggles)
 *
 * Feature is only accessible if ALL conditions are met
 *
 * Usage:
 * <GuestProtectedRoute
 *   requiredSetting="allowTimelineViewing"
 *   requiredPermission="timeline.read"
 * >
 *   <Timeline />
 * </GuestProtectedRoute>
 */
const GuestProtectedRoute = ({
  children,
  requiredSetting = null,
  requiredPermission = null,
  customMessage = null,
  redirectTo = null,
}) => {
  const { weddingId } = useParams();
  const [loading, setLoading] = useState(true);
  const [hasAccess, setHasAccess] = useState(false);
  const [wedding, setWedding] = useState(null);
  const [denialReason, setDenialReason] = useState(null);
  const { hasPermission, loading: permissionsLoading } = useGuestRolePermissions();
  const { isMaintenanceMode, loading: maintenanceLoading } = useMaintenanceMode();
  const db = getFirestore();

  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  useEffect(() => {
    const checkAccess = async () => {
      // Wait for maintenance mode and RBAC permissions to load
      if (maintenanceLoading || permissionsLoading) {
        return;
      }

      // Check maintenance mode first - blocks all guest access
      if (isMaintenanceMode) {
        setHasAccess(false);
        setDenialReason('maintenance');
        setLoading(false);
        return;
      }

      // If no restrictions specified, allow access
      if (!weddingId || (!requiredSetting && !requiredPermission)) {
        setHasAccess(true);
        setLoading(false);
        return;
      }

      try {
        const weddingRef = doc(db, 'weddings', weddingId);
        const weddingSnap = await getDoc(weddingRef);

        if (weddingSnap.exists()) {
          const weddingData = weddingSnap.data();
          setWedding(weddingData);

          // Check RBAC permission first
          if (requiredPermission && !hasPermission(requiredPermission)) {
            setHasAccess(false);
            setDenialReason('permission');
            setLoading(false);
            return;
          }

          // Check wedding setting
          if (requiredSetting) {
            const settingValue = weddingData[requiredSetting];
            if (settingValue !== true) {
              setHasAccess(false);
              setDenialReason('setting');
              setLoading(false);
              return;
            }
          }

          // Both checks passed
          setHasAccess(true);
        } else {
          setHasAccess(false);
          setDenialReason('wedding_not_found');
        }
      } catch (error) {
        console.error('Error checking guest access:', error);
        setHasAccess(false);
        setDenialReason('error');
      } finally {
        setLoading(false);
      }
    };

    checkAccess();
  }, [weddingId, requiredSetting, requiredPermission, hasPermission, permissionsLoading, isMaintenanceMode, maintenanceLoading, db]);

  // Show loading state
  if (loading) {
    return (
      <Center h="100vh">
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text color="gray.600" fontSize="lg">
            Loading...
          </Text>
        </VStack>
      </Center>
    );
  }

  // Check if portal is enabled
  if (wedding && wedding.portalEnabled === false) {
    return (
      <Center minH="70vh" bg={bgColor} p={4}>
        <VStack spacing={6} textAlign="center" maxW="md">
          <Box
            p={6}
            bg={cardBg}
            borderRadius="full"
            shadow="lg"
          >
            <Icon as={FiLock} boxSize={16} color="red.500" />
          </Box>

          <VStack spacing={3}>
            <Text fontSize="2xl" fontWeight="bold" color="gray.800">
              Portal Disabled
            </Text>
            <Text color="gray.600">
              The wedding portal is currently disabled by the couple.
            </Text>
          </VStack>

          <Button
            leftIcon={<Icon as={FiHome} />}
            colorScheme="blue"
            size="lg"
            onClick={() => window.location.href = '/'}
          >
            Go to Home
          </Button>
        </VStack>
      </Center>
    );
  }

  // Check if feature is enabled
  if (!hasAccess) {
    const featureName = requiredSetting
      ? requiredSetting.replace('allow', '').replace('Viewing', ' Viewing').replace(/([A-Z])/g, ' $1').trim()
      : 'this feature';

    if (redirectTo) {
      return <Navigate to={redirectTo} replace />;
    }

    // Special handling for maintenance mode
    if (denialReason === 'maintenance') {
      return <Navigate to="/maintenance" replace />;
    }

    // Determine the reason message
    let reasonMessage = customMessage;
    if (!reasonMessage) {
      if (denialReason === 'permission') {
        reasonMessage = `Guest role does not have permission to access ${featureName}. The system administrator has restricted this feature in Role Management.`;
      } else if (denialReason === 'setting') {
        reasonMessage = `${featureName} has been disabled for this wedding portal. The couple has chosen to restrict access to this feature.`;
      } else {
        reasonMessage = `Access to ${featureName} is currently restricted.`;
      }
    }

    return (
      <Center minH="70vh" bg={bgColor} p={4}>
        <VStack spacing={6} textAlign="center" maxW="md">
          <Box
            p={6}
            bg={cardBg}
            borderRadius="full"
            shadow="lg"
          >
            <Icon as={FiLock} boxSize={16} color="orange.500" />
          </Box>

          <VStack spacing={3}>
            <Text fontSize="2xl" fontWeight="bold" color="gray.800">
              Access Restricted
            </Text>
            <Text color="gray.600">
              {reasonMessage}
            </Text>
          </VStack>

          <Box bg="orange.50" p={4} borderRadius="md" borderLeft="4px" borderColor="orange.500" w="full">
            <Text fontSize="sm" color="gray.700" fontWeight="semibold" mb={2}>
              Why am I seeing this?
            </Text>
            <Text fontSize="sm" color="gray.700">
              {denialReason === 'permission'
                ? 'The system administrator has disabled this feature for all guests through Role Management settings.'
                : 'The couple has disabled this feature for their wedding portal through Portal Settings.'}
            </Text>
          </Box>

          <Button
            leftIcon={<Icon as={FiHome} />}
            colorScheme="blue"
            size="lg"
            onClick={() => window.location.href = `/portal/${weddingId}`}
          >
            Back to Portal Home
          </Button>
        </VStack>
      </Center>
    );
  }

  // Access granted
  return children;
};

export default GuestProtectedRoute;
