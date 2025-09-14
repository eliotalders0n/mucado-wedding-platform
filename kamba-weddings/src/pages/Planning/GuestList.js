import { useState, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import {
  getGuests,
  addGuest,
  updateGuest,
  deleteGuest,
} from "../../firebase/firestore";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Select,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  IconButton,
  useToast,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Progress,
  Textarea,
  Switch,
  FormControl,
  FormLabel,
  useBreakpointValue,
  Flex,
  Stack,
} from "@chakra-ui/react";
import {
  AddIcon,
  EditIcon,
  DeleteIcon,
  EmailIcon,
  PhoneIcon,
  CheckIcon,
  CloseIcon,
  DownloadIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";

const rsvpStatuses = ["pending", "attending", "declined", "maybe"];
const guestTypes = ["adult", "child", "infant"];
const dietaryRestrictions = [
  "none",
  "vegetarian",
  "vegan",
  "gluten-free",
  "halal",
  "kosher",
  "other",
];

export default function GuestList() {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGuest, setNewGuest] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    rsvpStatus: "pending",
    guestType: "adult",
    plusOne: false,
    dietaryRestrictions: "none",
    notes: "",
    invitedDate: new Date().toISOString().split("T")[0],
    rsvpDate: "",
    tableAssignment: "",
  });
  const [editingGuest, setEditingGuest] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const { currentWedding } = useWedding();
  const isDesktop = useBreakpointValue({ base: false, md: true });

  useEffect(() => {
    if (!currentWedding) return;

    const loadGuests = async () => {
      try {
        setLoading(true);
        const firestoreGuests = await getGuests(currentWedding.id);
        setGuests(firestoreGuests);
      } catch (error) {
        console.error("Error loading guests:", error);
      } finally {
        setLoading(false);
      }
    };

    loadGuests();
  }, [currentWedding]);

  const totalGuests = guests.length;
  const attending = guests.filter((g) => g.rsvpStatus === "attending").length;
  const declined = guests.filter((g) => g.rsvpStatus === "declined").length;
  const pending = guests.filter((g) => g.rsvpStatus === "pending").length;
  const maybe = guests.filter((g) => g.rsvpStatus === "maybe").length;
  const expectedAttendance = guests.filter(g => g.rsvpStatus === 'attending').reduce((total, guest) => total + 1 + (guest.plusOne ? 1 : 0), 0);
  const rsvpRate = totalGuests > 0 ? Math.round(((attending + declined + maybe) / totalGuests) * 100) : 0;

  const filteredGuests = guests.filter((guest) => {
    const matchesFilter = filterStatus === "all" || guest.rsvpStatus === filterStatus;
    const matchesSearch = searchTerm === "" || guest.name.toLowerCase().includes(searchTerm.toLowerCase()) || guest.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const addGuestToFirestore = async () => {
    if (!newGuest.name.trim() || !currentWedding) return;
    try {
      const guestId = await addGuest(currentWedding.id, newGuest);
      setGuests([...guests, { ...newGuest, id: guestId }]);
      resetForm();
      onClose();
      toast({ title: "Guest added!", description: newGuest.name, status: "success", duration: 2000, isClosable: true });
    } catch (error) {
      toast({ title: "Error adding guest", description: error.message, status: "error", duration: 3000, isClosable: true });
    }
  };

  const editGuest = (guest) => {
    setEditingGuest(guest);
    setNewGuest({ ...guest });
    onOpen();
  };

  const updateGuestInFirestore = async () => {
    if (!editingGuest || !currentWedding) return;
    try {
      await updateGuest(currentWedding.id, editingGuest.id, newGuest);
      setGuests(guests.map((g) => (g.id === editingGuest.id ? { ...newGuest, id: editingGuest.id } : g)));
      setEditingGuest(null);
      resetForm();
      onClose();
      toast({ title: "Guest updated!", status: "success", duration: 2000, isClosable: true });
    } catch (error) {
      toast({ title: "Error updating guest", description: error.message, status: "error", duration: 3000, isClosable: true });
    }
  };

  const deleteGuestFromFirestore = async (guestId) => {
    if (!currentWedding) return;
    try {
      await deleteGuest(currentWedding.id, guestId);
      setGuests(guests.filter((guest) => guest.id !== guestId));
      toast({ title: "Guest removed", status: "info", duration: 2000, isClosable: true });
    } catch (error) {
      toast({ title: "Error deleting guest", description: error.message, status: "error", duration: 3000, isClosable: true });
    }
  };

  const resetForm = () => {
    setNewGuest({ name: "", email: "", phone: "", address: "", rsvpStatus: "pending", guestType: "adult", plusOne: false, dietaryRestrictions: "none", notes: "", invitedDate: new Date().toISOString().split("T")[0], rsvpDate: "", tableAssignment: "" });
  };

  const updateRSVP = async (guestId, status) => {
    if (!currentWedding) return;
    const guest = guests.find((g) => g.id === guestId);
    if (!guest) return;
    try {
      const updates = { ...guest, rsvpStatus: status, rsvpDate: new Date().toISOString().split("T")[0] };
      await updateGuest(currentWedding.id, guestId, updates);
      setGuests(guests.map((g) => (g.id === guestId ? updates : g)));
      toast({ title: `RSVP updated for ${guest.name}`, description: `Status: ${status}`, status: "success", duration: 2000, isClosable: true });
    } catch (error) {
      toast({ title: "Error updating RSVP", description: error.message, status: "error", duration: 3000, isClosable: true });
    }
  };

  const getRSVPStatusColor = (status) => ({ attending: "green", declined: "red", maybe: "yellow", pending: "gray" }[status] || "gray");

  const GuestCard = ({ guest }) => (
    <Card variant="outline">
      <CardBody>
        <VStack align="stretch" spacing={3}>
            <Flex justify="space-between" align="center">
                <Heading size="sm">{guest.name}</Heading>
                <HStack>
                    <IconButton icon={<EditIcon />} size="sm" variant="ghost" colorScheme="gold" onClick={() => editGuest(guest)} />
                    <IconButton icon={<DeleteIcon />} size="sm" variant="ghost" colorScheme="red" onClick={() => deleteGuestFromFirestore(guest.id)} />
                </HStack>
            </Flex>
            <Menu>
                <MenuButton as={Button} size="xs" variant="outline" colorScheme={getRSVPStatusColor(guest.rsvpStatus)} rightIcon={<ChevronDownIcon />}>{guest.rsvpStatus}</MenuButton>
                <MenuList>{rsvpStatuses.map(s => <MenuItem key={s} onClick={() => updateRSVP(guest.id, s)}>{s}</MenuItem>)}</MenuList>
            </Menu>
            <VStack align="stretch" spacing={1} fontSize="sm">
                <HStack><EmailIcon color="gray.500" /> <Text>{guest.email}</Text></HStack>
                <HStack><PhoneIcon color="gray.500" /> <Text>{guest.phone}</Text></HStack>
            </VStack>
            <HStack justify="space-between" fontSize="sm">
                <Text>Plus One:</Text>
                <Badge colorScheme={guest.plusOne ? "green" : "gray"}>{guest.plusOne ? "Yes" : "No"}</Badge>
            </HStack>
            <HStack justify="space-between" fontSize="sm">
                <Text>Diet:</Text>
                <Text>{guest.dietaryRestrictions}</Text>
            </HStack>
        </VStack>
      </CardBody>
    </Card>
  );

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>Guest List Management</Heading>
          <Text color="gray.600">Manage your wedding guest list, track RSVPs, and organize seating</Text>
        </Box>

        <SimpleGrid columns={{ base: 2, md: 5 }} spacing={6}>
            <Stat><StatLabel>Total Guests</StatLabel><StatNumber color="brand.500">{totalGuests}</StatNumber></Stat>
            <Stat><StatLabel>Attending</StatLabel><StatNumber color="green.500">{attending}</StatNumber></Stat>
            <Stat><StatLabel>Declined</StatLabel><StatNumber color="red.500">{declined}</StatNumber></Stat>
            <Stat><StatLabel>Pending</StatLabel><StatNumber color="gray.500">{pending}</StatNumber></Stat>
            <Stat><StatLabel>RSVP Rate</StatLabel><StatNumber color="gold.500">{rsvpRate}%</StatNumber></Stat>
        </SimpleGrid>

        <Card>
          <CardHeader>
            <Flex justify="space-between" align={{ base: 'flex-start', sm: 'center' }} direction={{ base: 'column', sm: 'row' }} gap={2}>
                <Box><Heading size="md">RSVP Progress</Heading><Text color="gray.600" fontSize="sm">Expected attendance: {expectedAttendance} people</Text></Box>
                <HStack wrap="wrap" justify="flex-end">
                    <Menu>
                        <MenuButton as={Button} rightIcon={<ChevronDownIcon />} leftIcon={<DownloadIcon />} colorScheme="gold" variant="outline" size="sm">Export</MenuButton>
                        <MenuList><MenuItem onClick={() => {}}>Export as JSON</MenuItem><MenuItem onClick={() => {}}>Export as CSV</MenuItem></MenuList>
                    </Menu>
                    <Button leftIcon={<AddIcon />} colorScheme="gold" onClick={onOpen} size="sm">Add Guest</Button>
                </HStack>
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <Progress value={rsvpRate} colorScheme="gold" size="lg" rounded="md" mb={4} />
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
                <HStack><Box w={3} h={3} bg="green.500" rounded="full" /><Text fontSize="sm">{attending} Attending</Text></HStack>
                <HStack><Box w={3} h={3} bg="red.500" rounded="full" /><Text fontSize="sm">{declined} Declined</Text></HStack>
                <HStack><Box w={3} h={3} bg="yellow.500" rounded="full" /><Text fontSize="sm">{maybe} Maybe</Text></HStack>
                <HStack><Box w={3} h={3} bg="gray.400" rounded="full" /><Text fontSize="sm">{pending} Pending</Text></HStack>
            </SimpleGrid>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stack direction={{ base: 'column', md: 'row' }} spacing={4}>
              <Input placeholder="Search guests..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              <Select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                <option value="all">All Status</option>
                {rsvpStatuses.map(s => <option key={s} value={s}>{s}</option>)}
              </Select>
            </Stack>
          </CardBody>
        </Card>

        <Card>
          <CardHeader><Heading size="md">Guest Details</Heading></CardHeader>
          <CardBody>
            {isDesktop ? (
              <TableContainer>
                <Table variant="simple" size="sm">
                  <Thead><Tr><Th>Name</Th><Th>Contact</Th><Th>RSVP Status</Th><Th>Plus One</Th><Th>Dietary</Th><Th>Actions</Th></Tr></Thead>
                  <Tbody>
                    {filteredGuests.map((guest) => (
                      <Tr key={guest.id}>
                        <Td><VStack align="start" spacing={1}><Text fontWeight="600">{guest.name}</Text>{guest.notes && <Text fontSize="xs" color="gray.500">{guest.notes}</Text>}</VStack></Td>
                        <Td><VStack align="start" spacing={1}><HStack><EmailIcon /><Text fontSize="xs">{guest.email}</Text></HStack><HStack><PhoneIcon /><Text fontSize="xs">{guest.phone}</Text></HStack></VStack></Td>
                        <Td><Menu><MenuButton as={Badge} colorScheme={getRSVPStatusColor(guest.rsvpStatus)} cursor="pointer">{guest.rsvpStatus}</MenuButton><MenuList>{rsvpStatuses.map(s => <MenuItem key={s} onClick={() => updateRSVP(guest.id, s)}>{s}</MenuItem>)}</MenuList></Menu></Td>
                        <Td><Badge colorScheme={guest.plusOne ? "green" : "gray"}>{guest.plusOne ? "Yes" : "No"}</Badge></Td>
                        <Td>{guest.dietaryRestrictions}</Td>
                        <Td><HStack><IconButton icon={<EditIcon/>} size="sm" variant="ghost" onClick={() => editGuest(guest)} /><IconButton icon={<DeleteIcon/>} size="sm" variant="ghost" colorScheme="red" onClick={() => deleteGuestFromFirestore(guest.id)} /></HStack></Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            ) : (
                <VStack spacing={4} align="stretch">
                    {filteredGuests.map(guest => <GuestCard key={guest.id} guest={guest} />)}
                </VStack>
            )}
          </CardBody>
        </Card>

        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>{editingGuest ? "Edit Guest" : "Add New Guest"}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Stack direction={{base: 'column', md: 'row'}} w="100%">
                  <Input placeholder="Full name" value={newGuest.name} onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })} />
                  <Select value={newGuest.guestType} onChange={(e) => setNewGuest({ ...newGuest, guestType: e.target.value })}>{guestTypes.map(t => <option key={t} value={t}>{t}</option>)}</Select>
                </Stack>
                <Stack direction={{base: 'column', md: 'row'}} w="100%">
                  <Input placeholder="Email" type="email" value={newGuest.email} onChange={(e) => setNewGuest({ ...newGuest, email: e.target.value })} />
                  <Input placeholder="Phone" value={newGuest.phone} onChange={(e) => setNewGuest({ ...newGuest, phone: e.target.value })} />
                </Stack>
                <Input placeholder="Address" value={newGuest.address} onChange={(e) => setNewGuest({ ...newGuest, address: e.target.value })} />
                <Stack direction={{base: 'column', md: 'row'}} w="100%">
                  <Select value={newGuest.rsvpStatus} onChange={(e) => setNewGuest({ ...newGuest, rsvpStatus: e.target.value })}>{rsvpStatuses.map(s => <option key={s} value={s}>{s}</option>)}</Select>
                  <Select value={newGuest.dietaryRestrictions} onChange={(e) => setNewGuest({ ...newGuest, dietaryRestrictions: e.target.value })}>{dietaryRestrictions.map(d => <option key={d} value={d}>{d}</option>)}</Select>
                </Stack>
                <FormControl display="flex" alignItems="center"><FormLabel htmlFor="plus-one" mb="0">Plus One</FormLabel><Switch id="plus-one" isChecked={newGuest.plusOne} onChange={(e) => setNewGuest({ ...newGuest, plusOne: e.target.checked })} /></FormControl>
                <Input placeholder="Table assignment" value={newGuest.tableAssignment} onChange={(e) => setNewGuest({ ...newGuest, tableAssignment: e.target.value })} />
                <Textarea placeholder="Notes" value={newGuest.notes} onChange={(e) => setNewGuest({ ...newGuest, notes: e.target.value })} />
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
              <Button colorScheme="gold" onClick={editingGuest ? updateGuestInFirestore : addGuestToFirestore}>{editingGuest ? "Update" : "Add"} Guest</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}