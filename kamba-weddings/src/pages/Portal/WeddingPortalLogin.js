import { useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Input,
  Button,
  useToast,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  FormControl,
  FormLabel,
  AlertIcon,
  Alert,
} from "@chakra-ui/react";
import { Outlet } from "react-router-dom";
import { getEventDisplayName } from "../../data/eventTypes";

export default function WeddingPortalLogin() {
  const { isAuthenticated, loginGuest } = useGuestAuth();
  const [accessCode, setAccessCode] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [weddingInfo, setWeddingInfo] = useState(null);
  const [loadingWedding, setLoadingWedding] = useState(true);
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { weddingId } = useParams();

  // Load event information and handle token login
  useEffect(() => {
    const loadWeddingInfo = async () => {
      if (!weddingId) {
        toast({
          title: "Invalid Event Portal",
          description: "Event ID is missing from the URL",
          status: "error",
          duration: 5000,
        });
        navigate("/");
        return;
      }

      try {
        const weddingRef = doc(db, "weddings", weddingId);
        const weddingSnap = await getDoc(weddingRef);

        if (!weddingSnap.exists()) {
          toast({
            title: "Event Not Found",
            description: "This event portal does not exist",
            status: "error",
            duration: 5000,
          });
          navigate("/");
          return;
        }

        const weddingData = weddingSnap.data();
        setWeddingInfo(weddingData);

        // Check if portal is enabled
        if (!weddingData.portalEnabled) {
          toast({
            title: "Portal Disabled",
            description:
              "This event portal is currently not accepting guests",
            status: "warning",
            duration: 5000,
          });
          return;
        }

        // Handle token login if present
        const params = new URLSearchParams(location.search);
        const token = params.get("token");
        if (token) {
          handleTokenLogin(token);
        }
      } catch (error) {
        console.error("Error loading event info:", error);
        toast({
          title: "Error Loading Event",
          description: "Please try again later",
          status: "error",
          duration: 5000,
        });
      } finally {
        setLoadingWedding(false);
      }
    };

    loadWeddingInfo();
  }, [weddingId, location, navigate, toast, db]);

  const handleTokenLogin = async (token) => {
    setLoading(true);
    try {
      const guestsRef = collection(db, `weddings/${weddingId}/guests`);
      const q = query(guestsRef, where("invitationToken", "==", token));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        toast({ title: "Invalid Invitation Link", status: "error" });
      } else {
        const guestDoc = querySnapshot.docs[0];
        loginGuest({ id: guestDoc.id, weddingId, ...guestDoc.data() });
        toast({ title: "Welcome!", status: "success" });
        navigate(`/portal/${weddingId}/gallery`, { replace: true });
      }
    } catch (error) {
      toast({
        title: "Error logging in",
        description: error.message,
        status: "error",
      });
    }
    setLoading(false);
  };

  const handleAccessCodeLogin = async () => {
    if (!weddingInfo) return;

    setLoading(true);
    try {
      const userCode = accessCode.trim().toUpperCase();
      const storedCode = weddingInfo.guestAccessCode?.toUpperCase();

      console.log('Debug - User entered code:', userCode);
      console.log('Debug - Stored code:', storedCode);
      console.log('Debug - Wedding info:', weddingInfo);

      // Check against guestAccessCode from wedding settings
      if (storedCode && userCode === storedCode) {
        loginGuest({
          name: "Valued Guest",
          accessMethod: "accessCode",
          weddingId,
          weddingCouple: getEventDisplayName(weddingInfo),
        });
        toast({
          title: `Welcome to ${getEventDisplayName(weddingInfo)}!`,
          status: "success",
        });
        navigate(`/portal/${weddingId}/gallery`, { replace: true });
      } else {
        toast({
          title: "Invalid Access Code",
          description: storedCode
            ? "Please check the code and try again"
            : "No access code has been set for this event",
          status: "error",
        });
      }
    } catch (error) {
      console.error('Access code login error:', error);
      toast({
        title: "Error logging in",
        description: error.message,
        status: "error",
      });
    }
    setLoading(false);
  };

  const handleGuestListLogin = async () => {
    setLoading(true);
    try {
      const guestsRef = collection(db, `weddings/${weddingId}/guests`);
      const q = query(
        guestsRef,
        where("name", "==", name),
        where("phone", "==", phone)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        toast({
          title: "Guest not found",
          description: "Please check your name and phone number.",
          status: "error",
        });
      } else {
        const guestDoc = querySnapshot.docs[0];
        loginGuest({ id: guestDoc.id, weddingId, ...guestDoc.data() });
        toast({ title: "Welcome!", status: "success" });
        navigate(`/portal/${weddingId}/gallery`, { replace: true });
      }
    } catch (error) {
      toast({
        title: "Error logging in",
        description: error.message,
        status: "error",
      });
    }
    setLoading(false);
  };

  if (loadingWedding) {
    return (
      <Container maxW="lg" py={{ base: "12", md: "24" }} centerContent>
        <VStack spacing={4}>
          <Text>Loading event information...</Text>
        </VStack>
      </Container>
    );
  }

  if (!weddingInfo) {
    return (
      <Container maxW="lg" py={{ base: "12", md: "24" }} centerContent>
        <VStack spacing={4}>
          <Text color="red.500">Unable to load event information</Text>
        </VStack>
      </Container>
    );
  }

  if (isAuthenticated) {
    return <Outlet />;
  }

  return (
    <Container maxW="lg" py={{ base: "12", md: "24" }} centerContent>
      <VStack spacing={8} textAlign="center">
        <Heading size="xl" color="brand.500">
          {getEventDisplayName(weddingInfo)} Portal
        </Heading>
        <Text color="gray.600">
          {weddingInfo.portalMessage ||
            "Welcome! Please sign in to view the event details."}
        </Text>
        {!weddingInfo.portalEnabled && (
          <Alert status="warning" borderRadius="md">
            <AlertIcon />
            This portal is currently disabled. Please check back later.
          </Alert>
        )}
      </VStack>

      {weddingInfo.portalEnabled && (
        <Box w="full" mt={10}>
          <Tabs isFitted variant="enclosed">
            <TabList>
              {weddingInfo.guestCodeRequired && <Tab>Access Code</Tab>}
              <Tab>Guest List</Tab>
            </TabList>
            <TabPanels>
              {weddingInfo.guestCodeRequired && (
                <TabPanel>
                  <VStack
                    as="form"
                    spacing={4}
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleAccessCodeLogin();
                    }}
                  >
                    <FormControl>
                      <FormLabel>Event Access Code</FormLabel>
                      <Input
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                        placeholder="Enter access code"
                        size="lg"
                        textAlign="center"
                        letterSpacing="wider"
                        fontWeight="semibold"
                        fontSize="lg"
                        textTransform="uppercase"
                        maxLength={10}
                      />
                      <Text
                        fontSize="sm"
                        color="gray.500"
                        textAlign="center"
                        mt={2}
                      >
                        Enter the access code provided by the host
                      </Text>
                    </FormControl>
                    <Button
                      type="submit"
                      colorScheme="brand"
                      isLoading={loading}
                      w="full"
                      size="lg"
                      isDisabled={!accessCode.trim()}
                    >
                      Enter Portal
                    </Button>
                  </VStack>
                </TabPanel>
              )}
              <TabPanel>
                <VStack
                  as="form"
                  spacing={4}
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleGuestListLogin();
                  }}
                >
                  <FormControl>
                    <FormLabel>Full Name</FormLabel>
                    <Input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name as on the guest list"
                      size="lg"
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Phone Number</FormLabel>
                    <Input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Your phone number"
                      type="tel"
                      size="lg"
                    />
                  </FormControl>
                  <Button
                    type="submit"
                    colorScheme="gold"
                    isLoading={loading}
                    w="full"
                    size="lg"
                    isDisabled={!name.trim() || !phone.trim()}
                  >
                    Verify Guest
                  </Button>
                </VStack>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Box>
      )}
    </Container>
  );
}
