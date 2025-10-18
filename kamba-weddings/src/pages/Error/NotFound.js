import React from 'react';
import { Box, Container, Heading, Text, Button, VStack, Icon, SimpleGrid, useColorModeValue } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { FiHome, FiArrowLeft, FiSearch, FiMapPin } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { useRBAC } from '../../contexts/RBACContext';

const NotFound = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { isAdmin } = useRBAC();
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

  const quickLinks = [
    { label: 'Home', icon: FiHome, path: '/' },
    ...(currentUser ? [
      { label: isAdmin() ? 'Admin Dashboard' : 'Planning Dashboard', icon: FiMapPin, path: isAdmin() ? '/admin' : '/planning' },
    ] : []),
    { label: 'Login', icon: FiSearch, path: '/login', show: !currentUser },
  ].filter(link => link.show !== false);

  return (
    <Box minH="100vh" bg={bgColor} display="flex" alignItems="center" justifyContent="center" py={12}>
      <Container maxW="2xl">
        <VStack spacing={8} textAlign="center">
          {/* 404 Number */}
          <Box position="relative">
            <Text
              fontSize={{ base: '8xl', md: '9xl' }}
              fontWeight="bold"
              color="gray.200"
              lineHeight="1"
            >
              404
            </Text>
            <Icon
              as={FiSearch}
              boxSize={16}
              color="blue.500"
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
            />
          </Box>

          {/* Title */}
          <VStack spacing={3}>
            <Heading size="2xl" color="gray.800">
              Page Not Found
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="md">
              The page you're looking for doesn't exist or has been moved.
            </Text>
          </VStack>

          {/* Description */}
          <Box bg={cardBg} p={6} borderRadius="lg" shadow="md" maxW="lg" w="full">
            <Text color="gray.600" fontSize="md" mb={4}>
              This could have happened because:
            </Text>
            <VStack spacing={2} align="start" pl={4}>
              <Text color="gray.600" fontSize="sm">• The URL was mistyped</Text>
              <Text color="gray.600" fontSize="sm">• The page has been removed or relocated</Text>
              <Text color="gray.600" fontSize="sm">• You followed an outdated link</Text>
              <Text color="gray.600" fontSize="sm">• You don't have permission to access this page</Text>
            </VStack>
          </Box>

          {/* Quick Links */}
          <Box w="full" maxW="lg">
            <Text fontSize="sm" color="gray.600" mb={4} fontWeight="semibold">
              Quick Links:
            </Text>
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
              {quickLinks.map((link, index) => (
                <Button
                  key={index}
                  leftIcon={<Icon as={link.icon} />}
                  variant="outline"
                  colorScheme="gray"
                  size="lg"
                  onClick={() => navigate(link.path)}
                  _hover={{ bg: 'gray.100', borderColor: 'blue.500', color: 'blue.500' }}
                >
                  {link.label}
                </Button>
              ))}
            </SimpleGrid>
          </Box>

          {/* Primary Actions */}
          <VStack spacing={4} pt={4} w="full" maxW="md">
            <Button
              leftIcon={<Icon as={FiHome} />}
              colorScheme="blue"
              size="lg"
              w="full"
              onClick={() => navigate('/')}
            >
              Go to Home
            </Button>
            <Button
              leftIcon={<Icon as={FiArrowLeft} />}
              variant="ghost"
              size="md"
              onClick={() => navigate(-1)}
            >
              Go Back
            </Button>
          </VStack>

          {/* Help Text */}
          <Text fontSize="sm" color="gray.500" pt={4}>
            Still can't find what you're looking for? Contact support at support@kambaweddings.com
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default NotFound;
