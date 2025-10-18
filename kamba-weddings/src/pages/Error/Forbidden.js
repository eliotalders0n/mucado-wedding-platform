import React from 'react';
import { Box, Container, Heading, Text, Button, VStack, Icon, Badge, useColorModeValue, List, ListItem, ListIcon } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { FiShield, FiHome, FiArrowLeft, FiAlertTriangle } from 'react-icons/fi';
import { useRBAC } from '../../contexts/RBACContext';

const Forbidden = ({ requiredPermission, requiredRole, message }) => {
  const navigate = useNavigate();
  const { userRole, ROLES } = useRBAC();
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  const getRoleBadgeColor = (roleId) => {
    switch (roleId) {
      case 'superadmin': return 'red';
      case 'admin': return 'purple';
      case 'couple': return 'blue';
      case 'vendor': return 'green';
      case 'guest': return 'gray';
      default: return 'gray';
    }
  };

  return (
    <Box minH="100vh" bg={bgColor} display="flex" alignItems="center" justifyContent="center" py={12}>
      <Container maxW="2xl">
        <VStack spacing={8} textAlign="center">
          {/* Icon */}
          <Box
            p={8}
            bg={cardBg}
            borderRadius="full"
            shadow="xl"
            position="relative"
          >
            <Icon as={FiShield} boxSize={20} color="orange.500" />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
              fontSize="6xl"
              fontWeight="bold"
              color="orange.500"
              opacity={0.1}
            >
              403
            </Box>
          </Box>

          {/* Title */}
          <VStack spacing={3}>
            <Heading size="2xl" color="gray.800">
              Access Forbidden
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="md">
              {message || "You don't have permission to access this page."}
            </Text>
          </VStack>

          {/* Permission Details */}
          <Box bg={cardBg} p={6} borderRadius="lg" shadow="md" maxW="lg" w="full">
            <VStack spacing={4} align="stretch">
              <Text fontWeight="semibold" color="gray.700">
                Access Details:
              </Text>

              {/* Current Role */}
              <Box>
                <Text fontSize="sm" color="gray.500" mb={2}>Your Current Role:</Text>
                <Badge colorScheme={getRoleBadgeColor(userRole)} fontSize="md" px={3} py={1}>
                  {ROLES[userRole]?.name || userRole}
                </Badge>
              </Box>

              {/* Required Permission */}
              {requiredPermission && (
                <Box>
                  <Text fontSize="sm" color="gray.500" mb={2}>Required Permission:</Text>
                  <Badge colorScheme="orange" fontSize="sm" px={3} py={1} fontFamily="mono">
                    {requiredPermission}
                  </Badge>
                </Box>
              )}

              {/* Required Role */}
              {requiredRole && (
                <Box>
                  <Text fontSize="sm" color="gray.500" mb={2}>Required Role:</Text>
                  <Badge colorScheme="purple" fontSize="md" px={3} py={1}>
                    {ROLES[requiredRole]?.name || requiredRole}
                  </Badge>
                </Box>
              )}

              {/* Help Text */}
              <Box bg="orange.50" p={4} borderRadius="md" borderLeft="4px" borderColor="orange.500">
                <List spacing={2} fontSize="sm" textAlign="left">
                  <ListItem>
                    <ListIcon as={FiAlertTriangle} color="orange.500" />
                    Contact your administrator to request access
                  </ListItem>
                  <ListItem>
                    <ListIcon as={FiAlertTriangle} color="orange.500" />
                    Verify you're logged in with the correct account
                  </ListItem>
                </List>
              </Box>
            </VStack>
          </Box>

          {/* Actions */}
          <VStack spacing={4} pt={4} w="full" maxW="md">
            <Button
              leftIcon={<Icon as={FiHome} />}
              colorScheme="blue"
              size="lg"
              w="full"
              onClick={() => navigate(userRole === 'admin' || userRole === 'superadmin' ? '/admin' : '/planning')}
            >
              {userRole === 'admin' || userRole === 'superadmin' ? 'Go to Admin Dashboard' : 'Go to Planning Dashboard'}
            </Button>
            <Button
              leftIcon={<Icon as={FiArrowLeft} />}
              variant="outline"
              colorScheme="gray"
              size="lg"
              w="full"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </VStack>

          {/* Contact */}
          <Text fontSize="sm" color="gray.500" pt={4}>
            Need access? Contact your administrator or email support@kambaweddings.com
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default Forbidden;
