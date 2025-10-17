import React from 'react';
import { Box, Container, Heading, Text, Button, VStack, Icon, useColorModeValue } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { FiLock, FiHome, FiArrowLeft } from 'react-icons/fi';

const Unauthorized = () => {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('gray.50', 'gray.900');
  const cardBg = useColorModeValue('white', 'gray.800');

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
            <Icon as={FiLock} boxSize={20} color="red.500" />
            <Box
              position="absolute"
              top="50%"
              left="50%"
              transform="translate(-50%, -50%)"
              fontSize="6xl"
              fontWeight="bold"
              color="red.500"
              opacity={0.1}
            >
              401
            </Box>
          </Box>

          {/* Title */}
          <VStack spacing={3}>
            <Heading size="2xl" color="gray.800">
              Authentication Required
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="md">
              You need to be logged in to access this page.
            </Text>
          </VStack>

          {/* Description */}
          <Box bg={cardBg} p={6} borderRadius="lg" shadow="md" maxW="lg" w="full">
            <Text color="gray.600" fontSize="md">
              Please log in to continue to this page. If you don't have an account yet, you can register for free.
            </Text>
          </Box>

          {/* Actions */}
          <VStack spacing={4} pt={4} w="full" maxW="md">
            <Button
              leftIcon={<Icon as={FiLock} />}
              colorScheme="blue"
              size="lg"
              w="full"
              onClick={() => navigate('/login', { state: { from: window.location.pathname } })}
            >
              Log In
            </Button>
            <Button
              leftIcon={<Icon as={FiHome} />}
              variant="outline"
              colorScheme="gray"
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
            Need help? Contact support at support@kambaweddings.com
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default Unauthorized;
