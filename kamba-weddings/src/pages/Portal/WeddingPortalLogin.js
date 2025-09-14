import { useState, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useGuestAuth } from '../../contexts/GuestAuthContext';
import { getFirestore, collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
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
  PinInput,
  PinInputField,
  HStack,
} from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';

export default function WeddingPortalLogin() {
  const { isAuthenticated, loginGuest } = useGuestAuth();
  const [pin, setPin] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const { weddingId } = useParams(); // Get weddingId from URL
  const db = getFirestore();

  // Handle token login
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    if (token) {
      handleTokenLogin(token);
    }
  }, [location, weddingId]);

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
        toast({ title: "Error logging in", description: error.message, status: "error" });
    }
    setLoading(false);
  };

  const handlePinLogin = async () => {
    setLoading(true);
    try {
        const weddingRef = doc(db, `weddings/${weddingId}`);
        const weddingSnap = await getDoc(weddingRef);
        if (weddingSnap.exists() && weddingSnap.data().accessPin === pin) {
            loginGuest({ name: 'Valued Guest', accessMethod: 'pin', weddingId });
            toast({ title: "Welcome!", status: "success" });
            navigate(`/portal/${weddingId}/gallery`, { replace: true });
        } else {
            toast({ title: "Invalid PIN", status: "error" });
        }
    } catch (error) {
        toast({ title: "Error logging in", description: error.message, status: "error" });
    }
    setLoading(false);
  };

  const handleGuestListLogin = async () => {
    setLoading(true);
    try {
        const guestsRef = collection(db, `weddings/${weddingId}/guests`);
        const q = query(guestsRef, where("name", "==", name), where("phone", "==", phone));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            toast({ title: "Guest not found", description: "Please check your name and phone number.", status: "error" });
        } else {
            const guestDoc = querySnapshot.docs[0];
            loginGuest({ id: guestDoc.id, weddingId, ...guestDoc.data() });
            toast({ title: "Welcome!", status: "success" });
            navigate(`/portal/${weddingId}/gallery`, { replace: true });
        }
    } catch (error) {
        toast({ title: "Error logging in", description: error.message, status: "error" });
    }
    setLoading(false);
  };

  if (isAuthenticated) {
    // If authenticated, render the portal's nested routes
    return <Outlet />;
  }

  return (
    <Container maxW="lg" py={{ base: '12', md: '24' }} centerContent>
      <VStack spacing={8} textAlign="center">
        <Heading size="xl">Wedding Portal</Heading>
        <Text>Welcome! Please sign in to view the wedding details.</Text>
      </VStack>

      <Box w="full" mt={10}>
        <Tabs isFitted variant="enclosed">
          <TabList>
            <Tab>PIN Access</Tab>
            <Tab>Guest List</Tab>
          </TabList>
          <TabPanels>
            <TabPanel>
              <VStack as="form" spacing={4} onSubmit={(e) => { e.preventDefault(); handlePinLogin(); }}>
                <FormControl>
                  <FormLabel>Wedding PIN</FormLabel>
                  <HStack>
                    <PinInput value={pin} onChange={setPin}>
                        <PinInputField /><PinInputField /><PinInputField /><PinInputField /><PinInputField /><PinInputField />
                    </PinInput>
                  </HStack>
                </FormControl>
                <Button type="submit" colorScheme="gold" isLoading={loading} w="full">Enter</Button>
              </VStack>
            </TabPanel>
            <TabPanel>
              <VStack as="form" spacing={4} onSubmit={(e) => { e.preventDefault(); handleGuestListLogin(); }}>
                <FormControl>
                  <FormLabel>Full Name</FormLabel>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
                </FormControl>
                <FormControl>
                  <FormLabel>Phone Number</FormLabel>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Your phone number" />
                </FormControl>
                <Button type="submit" colorScheme="gold" isLoading={loading} w="full">Verify</Button>
              </VStack>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Container>
  );
}