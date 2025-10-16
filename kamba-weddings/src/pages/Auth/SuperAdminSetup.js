import { useState } from 'react';
import {
  Flex,
  Box,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
  Button,
  Heading,
  Text,
  useColorModeValue,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  useToast,
  Badge,
  VStack,
  HStack,
} from '@chakra-ui/react';
import { ViewIcon, ViewOffIcon, LockIcon } from '@chakra-ui/icons';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../../firebase/config';

/**
 * SUPER ADMIN SETUP PAGE
 *
 * ⚠️ IMPORTANT SECURITY NOTICE ⚠️
 * This page should ONLY be used ONCE to create your first super admin.
 * After creating the super admin:
 * 1. Remove this file
 * 2. Remove the route from App.js
 * 3. Use the admin panel to create additional admins
 *
 * To use this page temporarily, add this route to App.js:
 * <Route path="/setup-super-admin" element={<SuperAdminSetup />} />
 */

export default function SuperAdminSetup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const toast = useToast();

  async function handleSubmit(e) {
    e.preventDefault();

    if (password !== passwordConfirm) {
      return setError('Passwords do not match');
    }

    if (password.length < 8) {
      return setError('Password must be at least 8 characters for super admin');
    }

    try {
      setError('');
      setLoading(true);

      // Create Firebase Auth user
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const userId = userCredential.user.uid;

      // Create Firestore document with super admin role
      await setDoc(doc(db, 'users', userId), {
        email: email,
        role: 'superadmin',
        displayName: `${firstName} ${lastName}`,
        firstName: firstName,
        lastName: lastName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
        status: 'active',
      });

      toast({
        title: 'Super Admin Created!',
        description: 'You can now access the admin panel',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });

      setSuccess(true);

      // Navigate to admin panel after 2 seconds
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } catch (error) {
      console.error('Setup error:', error);

      if (error.code === 'auth/email-already-in-use') {
        setError('Email already in use. Sign in and update your role in Firestore manually.');
      } else if (error.code === 'auth/invalid-email') {
        setError('Invalid email address.');
      } else {
        setError('Failed to create super admin. Check console for details.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Flex
      minH={'100vh'}
      align={'center'}
      justify={'center'}
      bg={useColorModeValue('gray.50', 'gray.800')}
    >
      <Stack spacing={8} mx={'auto'} maxW={'lg'} py={12} px={6}>
        <VStack align={'center'} spacing={2}>
          <HStack>
            <LockIcon boxSize={8} color="red.500" />
            <Heading fontSize={'3xl'} color="red.500">
              Super Admin Setup
            </Heading>
          </HStack>
          <Badge colorScheme="red" fontSize="md" px={3} py={1}>
            ONE-TIME USE ONLY
          </Badge>
          <Text fontSize={'md'} color={'gray.600'} textAlign="center">
            Create the first super administrator account
          </Text>
        </VStack>

        <Box
          rounded={'lg'}
          bg={useColorModeValue('white', 'gray.700')}
          boxShadow={'xl'}
          p={8}
          borderWidth={2}
          borderColor="red.500"
        >
          <Alert status="warning" mb={6} borderRadius="md">
            <AlertIcon />
            <Box>
              <AlertTitle>Security Warning</AlertTitle>
              <AlertDescription fontSize="sm">
                This page should be removed after setup. Only use it to create your first super admin.
              </AlertDescription>
            </Box>
          </Alert>

          {success ? (
            <Alert status="success" borderRadius="md">
              <AlertIcon />
              <Box>
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Super admin created. Redirecting to admin panel...
                </AlertDescription>
              </Box>
            </Alert>
          ) : (
            <>
              {error && (
                <Alert status="error" mb={4} borderRadius="md">
                  <AlertIcon />
                  {error}
                </Alert>
              )}

              <form onSubmit={handleSubmit}>
                <Stack spacing={4}>
                  <HStack>
                    <FormControl isRequired>
                      <FormLabel>First Name</FormLabel>
                      <Input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        focusBorderColor="red.500"
                      />
                    </FormControl>
                    <FormControl isRequired>
                      <FormLabel>Last Name</FormLabel>
                      <Input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        focusBorderColor="red.500"
                      />
                    </FormControl>
                  </HStack>

                  <FormControl isRequired>
                    <FormLabel>Email Address</FormLabel>
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      focusBorderColor="red.500"
                      placeholder="admin@example.com"
                    />
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Password (min 8 characters)</FormLabel>
                    <InputGroup>
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        focusBorderColor="red.500"
                      />
                      <InputRightElement h={'full'}>
                        <Button
                          variant={'ghost'}
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <ViewIcon /> : <ViewOffIcon />}
                        </Button>
                      </InputRightElement>
                    </InputGroup>
                  </FormControl>

                  <FormControl isRequired>
                    <FormLabel>Confirm Password</FormLabel>
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={passwordConfirm}
                      onChange={(e) => setPasswordConfirm(e.target.value)}
                      focusBorderColor="red.500"
                    />
                  </FormControl>

                  <Stack spacing={6} pt={2}>
                    <Alert status="info" borderRadius="md">
                      <AlertIcon />
                      <Text fontSize="sm">
                        This account will have full system access. Choose a strong password.
                      </Text>
                    </Alert>

                    <Button
                      type="submit"
                      size="lg"
                      colorScheme="red"
                      isLoading={loading}
                      loadingText="Creating Super Admin..."
                    >
                      Create Super Admin
                    </Button>
                  </Stack>

                  <Alert status="warning" borderRadius="md" mt={4}>
                    <AlertIcon />
                    <Text fontSize="xs">
                      <strong>Remember:</strong> Delete this file and route after creating your admin!
                    </Text>
                  </Alert>
                </Stack>
              </form>
            </>
          )}
        </Box>

        <Box bg="orange.50" p={4} borderRadius="md" borderWidth={1} borderColor="orange.200">
          <VStack align="start" spacing={2}>
            <Text fontSize="sm" fontWeight="bold" color="orange.800">
              📝 After Setup:
            </Text>
            <Text fontSize="xs" color="orange.700">
              1. Remove /src/pages/Auth/SuperAdminSetup.js
            </Text>
            <Text fontSize="xs" color="orange.700">
              2. Remove the route from App.js
            </Text>
            <Text fontSize="xs" color="orange.700">
              3. Use the admin panel to create additional admins
            </Text>
          </VStack>
        </Box>
      </Stack>
    </Flex>
  );
}
