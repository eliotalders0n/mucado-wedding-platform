import { useState } from 'react';
import {
  Flex,
  Box,
  FormControl,
  FormLabel,
  Input,
  Checkbox,
  Stack,
  Button,
  Heading,
  Text,
  useColorModeValue,
  Alert,
  AlertIcon,
  useToast,
} from '@chakra-ui/react';
import { Link as RouterLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import GoogleLoginButton from '../../components/GoogleLoginButton';

export default function Login() {
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirect');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  async function handleSubmit(e) {
    e.preventDefault();

    // Validation
    if (!email.trim() || !password.trim()) {
      return setError('Please provide both email and password');
    }

    try {
      setError('');
      setLoading(true);

      await login(email, password);

      toast({
        title: 'Welcome back!',
        description: 'Successfully signed in',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });

      // Navigate to redirect URL if provided, otherwise planning dashboard
      navigate(redirectUrl || '/planning');
    } catch (error) {
      console.error('Login error:', error);

      // Handle specific Firebase errors
      if (error.code === 'auth/user-not-found') {
        setError('No account found with this email. Please sign up first.');
      } else if (error.code === 'auth/wrong-password') {
        setError('Incorrect password. Please try again.');
      } else if (error.code === 'auth/invalid-email') {
        setError('Invalid email address.');
      } else if (error.code === 'auth/user-disabled') {
        setError('This account has been disabled. Please contact support.');
      } else if (error.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please try again later.');
      } else if (error.code === 'auth/network-request-failed') {
        setError('Could not reach Firebase Auth. Check your internet connection, VPN, firewall, or browser privacy extensions and try again.');
      } else if (error.code === 'auth/operation-not-allowed') {
        setError('Email/password login is not enabled in Firebase Authentication.');
      } else {
        setError('Failed to sign in. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Flex
      minH={'calc(100vh - 120px)'}
      align={'center'}
      justify={'center'}
      bg={useColorModeValue('gray.50', 'gray.800')}>
      <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
        <Stack align={'center'}>
          <Heading fontSize={'4xl'} color={'brand.500'}>
            Welcome back
          </Heading>
          <Text fontSize={'lg'} color={'gray.600'}>
            to your <Text as="span" color={'brand.500'}>MUCADO</Text> account
          </Text>
        </Stack>
        <Box
          rounded={'lg'}
          bg={useColorModeValue('white', 'gray.700')}
          boxShadow={'lg'}
          p={8}>
          {error && (
            <Alert status="error" mb={4}>
              <AlertIcon />
              {error}
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <Stack spacing={4}>
              <FormControl id="email" isRequired>
                <FormLabel>Email address</FormLabel>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  focusBorderColor="brand.500"
                />
              </FormControl>
              <FormControl id="password" isRequired>
                <FormLabel>Password</FormLabel>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  focusBorderColor="brand.500"
                />
              </FormControl>
              <Stack spacing={10}>
                <Stack
                  direction={{ base: 'column', sm: 'row' }}
                  align={'start'}
                  justify={'space-between'}>
                  <Checkbox colorScheme="brand">Remember me</Checkbox>
                  <Text color={'brand.500'} cursor="pointer">
                    Forgot password?
                  </Text>
                </Stack>
                <Button
                  type="submit"
                  bg={'brand.500'}
                  color={'white'}
                  _hover={{
                    bg: 'brand.600',
                  }}
                  disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign in'}
                </Button>
                
                <Box textAlign="center">
                  <Text color="gray.500" mb={4}>
                    or
                  </Text>
                  <GoogleLoginButton />
                </Box>
                
                <Text textAlign="center">
                  Don't have an account?{' '}
                  <Text as={RouterLink} to="/register" color="brand.500">
                    Sign up
                  </Text>
                </Text>
              </Stack>
            </Stack>
          </form>
        </Box>
      </Stack>
    </Flex>
  );
}
