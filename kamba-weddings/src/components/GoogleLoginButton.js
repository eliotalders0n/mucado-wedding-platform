import { useState } from 'react';
import {
  Button,
  Icon,
  useColorModeValue,
  Alert,
  AlertIcon,
  Box
} from '@chakra-ui/react';
import { FaGoogle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { initializeOnboarding } from '../firebase/onboardingFirestore';

export default function GoogleLoginButton({ 
  size = 'lg', 
  width = 'full',
  showError = true,
  onSuccess,
  onError 
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      setError('');
      setLoading(true);

      const { userCredential, isNewUser } = await loginWithGoogle();

      // Initialize onboarding for new users
      if (isNewUser && userCredential?.user?.uid) {
        await initializeOnboarding(userCredential.user.uid);
      }

      // Call success callback if provided
      if (onSuccess) {
        onSuccess({ userCredential, isNewUser });
      } else {
        // Default behavior - navigate to planning
        navigate('/planning');
      }
    } catch (error) {
      const errorMessage = 'Failed to sign in with Google. Please try again.';
      setError(errorMessage);

      // Call error callback if provided
      if (onError) {
        onError(error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box width={width}>
      {error && showError && (
        <Alert status="error" mb={4} borderRadius="md">
          <AlertIcon />
          {error}
        </Alert>
      )}
      
      <Button
        w={width}
        size={size}
        variant="outline"
        colorScheme="gray"
        leftIcon={<Icon as={FaGoogle} color="red.500" />}
        onClick={handleGoogleLogin}
        isLoading={loading}
        loadingText="Signing in with Google..."
        bg={useColorModeValue('white', 'gray.700')}
        border="2px"
        borderColor={useColorModeValue('gray.200', 'gray.600')}
        _hover={{
          bg: useColorModeValue('gray.50', 'gray.600'),
          borderColor: useColorModeValue('gray.300', 'gray.500'),
          transform: 'translateY(-1px)',
          boxShadow: 'md'
        }}
        _active={{
          transform: 'translateY(0)',
          boxShadow: 'sm'
        }}
        transition="all 0.2s"
        fontWeight="medium"
      >
        Continue with Google
      </Button>
    </Box>
  );
}