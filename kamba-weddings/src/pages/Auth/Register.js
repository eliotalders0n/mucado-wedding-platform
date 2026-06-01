import { useState } from "react";
import {
  Flex,
  Box,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  HStack,
  InputRightElement,
  Stack,
  Button,
  Heading,
  Text,
  useColorModeValue,
  Alert,
  AlertIcon,
  useToast,
  SimpleGrid,
  Card,
  CardBody,
  Icon,
} from "@chakra-ui/react";
import { ViewIcon, ViewOffIcon, CalendarIcon, SearchIcon, ArrowBackIcon } from "@chakra-ui/icons";
import { Link as RouterLink, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import GoogleLoginButton from "../../components/GoogleLoginButton";
import { initializeOnboarding } from "../../firebase/onboardingFirestore";

export default function Register() {
  const [searchParams] = useSearchParams();
  const urlIntent = searchParams.get("intent");
  const redirectUrl = searchParams.get("redirect");

  const [intent, setIntent] = useState(urlIntent === "client" ? "client" : null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();
  const bgColor = useColorModeValue("gray.50", "gray.800");
  const cardBgColor = useColorModeValue("white", "gray.700");

  const isClientFlow = intent === "client";

  async function handleSubmit(e) {
    e.preventDefault();

    if (!firstName.trim() || !lastName.trim()) {
      return setError("Please provide both first and last name");
    }

    if (password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    if (password !== passwordConfirm) {
      return setError("Passwords do not match");
    }

    try {
      setError("");
      setLoading(true);

      const additionalData = {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        displayName: `${firstName.trim()} ${lastName.trim()}`,
        phone: phone.trim() || null,
        role: "couple",
      };

      const userCredential = await signup(email, password, additionalData);

      // Only initialize onboarding for planners, not clients
      if (!isClientFlow && userCredential?.user?.uid) {
        await initializeOnboarding(userCredential.user.uid);
      }

      toast({
        title: "Account created successfully!",
        description: isClientFlow
          ? "You can now contact event professionals"
          : "Let's set up your profile",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      navigate(isClientFlow ? redirectUrl || "/planners" : "/planning");
    } catch (error) {
      console.error("Signup error:", error);

      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered. Please sign in instead.");
      } else if (error.code === "auth/invalid-email") {
        setError("Invalid email address.");
      } else if (error.code === "auth/weak-password") {
        setError("Password is too weak. Please use a stronger password.");
      } else if (error.code === "auth/network-request-failed") {
        setError("Could not reach Firebase Auth. Check your internet connection, VPN, firewall, or browser privacy extensions and try again.");
      } else if (
        error.code === "auth/admin-restricted-operation" ||
        error.code === "auth/operation-not-allowed"
      ) {
        setError("Account creation is currently disabled in Firebase Authentication. Enable client sign-up for this project, then try again.");
      } else {
        setError("Failed to create an account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  }

  // Choice screen — shown when no intent is selected
  if (!intent) {
    return (
      <Flex
        minH={"calc(100vh - 120px)"}
        align={"center"}
        justify={"center"}
        bg={bgColor}
      >
        <Stack spacing={8} mx={"auto"} maxW={"2xl"} py={12} px={6}>
          <Stack align={"center"}>
            <Heading fontSize={"4xl"} textAlign={"center"} color={"brand.500"}>
              Welcome to MUCADO
            </Heading>
            <Text fontSize={"lg"} color={"gray.600"}>
              What would you like to do?
            </Text>
          </Stack>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
            <Card
              shadow="lg"
              variant="outline"
              cursor="pointer"
              onClick={() => setIntent("plan")}
              _hover={{ borderColor: "gold.500", shadow: "xl", transform: "translateY(-2px)" }}
              transition="all 0.2s"
            >
              <CardBody textAlign="center" py={10}>
                <Icon as={CalendarIcon} boxSize={10} color="gold.500" mb={4} />
                <Heading size="md" mb={2}>
                  Plan an Event
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  Create your account and choose a tailored event workspace
                </Text>
              </CardBody>
            </Card>
            <Card
              shadow="lg"
              variant="outline"
              cursor="pointer"
              onClick={() => navigate("/planners")}
              _hover={{ borderColor: "gold.500", shadow: "xl", transform: "translateY(-2px)" }}
              transition="all 0.2s"
            >
              <CardBody textAlign="center" py={10}>
                <Icon as={SearchIcon} boxSize={10} color="gold.500" mb={4} />
                <Heading size="md" mb={2}>
                  Find an Event Pro
                </Heading>
                <Text color="gray.600" fontSize="sm">
                  Browse professional planners and event service providers
                </Text>
              </CardBody>
            </Card>
          </SimpleGrid>
          <Stack pt={2}>
            <Text align={"center"}>
              Already have an account?{" "}
              <Text as={RouterLink} to="/login" color={"brand.500"}>
                Sign in
              </Text>
            </Text>
          </Stack>
        </Stack>
      </Flex>
    );
  }

  // Signup form — shown for both "plan" and "client" intents
  return (
    <Flex
      minH={"calc(100vh - 120px)"}
      align={"center"}
      justify={"center"}
      bg={bgColor}
    >
      <Stack spacing={8} mx={"auto"} maxW={"lg"} py={12} px={6}>
        <Stack align={"center"}>
          <Heading fontSize={"4xl"} textAlign={"center"} color={"brand.500"}>
            {isClientFlow ? "Create Your Account" : "Start Your Journey"}
          </Heading>
          <Text fontSize={"lg"} color={"gray.600"}>
            {isClientFlow ? (
              "Sign up to contact event professionals"
            ) : (
              <>
                Create your{" "}
                <Text as="span" color={"brand.500"}>
                  MUCADO
                </Text>{" "}
                account
              </>
            )}
          </Text>
        </Stack>
        <Box
          rounded={"lg"}
          bg={cardBgColor}
          boxShadow={"lg"}
          p={8}
        >
          {!urlIntent && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowBackIcon />}
              mb={4}
              onClick={() => setIntent(null)}
            >
              Back
            </Button>
          )}
          {error && (
            <Alert status="error" mb={4}>
              <AlertIcon />
              {error}
            </Alert>
          )}
          <form onSubmit={handleSubmit}>
            <Stack spacing={4}>
              <HStack>
                <Box>
                  <FormControl id="firstName" isRequired>
                    <FormLabel>First Name</FormLabel>
                    <Input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      focusBorderColor="brand.500"
                    />
                  </FormControl>
                </Box>
                <Box>
                  <FormControl id="lastName" isRequired>
                    <FormLabel>Last Name</FormLabel>
                    <Input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      focusBorderColor="brand.500"
                    />
                  </FormControl>
                </Box>
              </HStack>
              <FormControl id="email" isRequired>
                <FormLabel>Email Address</FormLabel>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  focusBorderColor="brand.500"
                  placeholder="your@email.com"
                />
              </FormControl>
              <FormControl id="phone">
                <FormLabel>Phone Number (Optional)</FormLabel>
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  focusBorderColor="brand.500"
                  placeholder="+260 XXX XXX XXX"
                />
              </FormControl>
              <FormControl id="password" isRequired>
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    focusBorderColor="brand.500"
                  />
                  <InputRightElement h={"full"}>
                    <Button
                      variant={"ghost"}
                      onClick={() => setShowPassword((s) => !s)}
                    >
                      {showPassword ? <ViewIcon /> : <ViewOffIcon />}
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>
              <FormControl id="passwordConfirm" isRequired>
                <FormLabel>Confirm Password</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={passwordConfirm}
                    onChange={(e) => setPasswordConfirm(e.target.value)}
                    focusBorderColor="brand.500"
                  />
                </InputGroup>
              </FormControl>
              <Stack spacing={10} pt={2}>
                <Button
                  type="submit"
                  loadingText="Creating account..."
                  size="lg"
                  bg={"brand.500"}
                  color={"white"}
                  _hover={{ bg: "brand.600" }}
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Sign up"}
                </Button>

                <Box textAlign="center">
                  <Text color="gray.500" mb={4}>
                    or
                  </Text>
                  <GoogleLoginButton />
                </Box>
              </Stack>
              <Stack pt={6}>
                <Text align={"center"}>
                  Already have an account?{" "}
                  <Text as={RouterLink} to="/login" color={"brand.500"}>
                    Sign in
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
