import { useState, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import {
  getGuests,
  addGuest,
  updateGuest,
  deleteGuest,
  createInvitation,
  getWeddingInvitations,
  updateInvitationStatus,
  deleteInvitation,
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
  LinkIcon,
  CopyIcon,
  ChatIcon,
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
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newGuest, setNewGuest] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    rsvpStatus: "pending",
    guestType: "adult",
    plusOne: false,
    plusOneDetails: {
      name: "",
      email: "",
      phone: "",
      dietaryRestrictions: "none",
      notes: "",
    },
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
  const {
    isOpen: isSendModalOpen,
    onOpen: onSendModalOpen,
    onClose: onSendModalClose,
  } = useDisclosure();
  const [selectedInvitation, setSelectedInvitation] = useState(null);
  const toast = useToast();
  const { currentWedding } = useWedding();
  const isDesktop = useBreakpointValue({ base: false, md: true });

  useEffect(() => {
    if (!currentWedding) return;

    const loadData = async () => {
      try {
        setLoading(true);
        const [firestoreGuests, weddingInvitations] = await Promise.all([
          getGuests(currentWedding.id),
          getWeddingInvitations(currentWedding.id),
        ]);
        setGuests(firestoreGuests);
        setInvitations(weddingInvitations);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentWedding]);

  const totalGuests = guests.length;
  const totalWithPlusOnes = guests.reduce((total, guest) => {
    let count = 1; // Main guest
    if (guest.plusOne) {
      count += 1; // Plus one guest
    }
    return total + count;
  }, 0);
  const attending = guests.filter((g) => g.rsvpStatus === "attending").length;
  const attendingWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "attending")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);
  const declined = guests.filter((g) => g.rsvpStatus === "declined").length;
  const declinedWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "declined")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);
  const pending = guests.filter((g) => g.rsvpStatus === "pending").length;
  const pendingWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "pending")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);
  const maybe = guests.filter((g) => g.rsvpStatus === "maybe").length;
  const maybeWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "maybe")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);
  const expectedAttendance = attendingWithPlusOnes;
  const rsvpRate =
    totalGuests > 0
      ? Math.round(((attending + declined + maybe) / totalGuests) * 100)
      : 0;
  const totalRsvpRate =
    totalWithPlusOnes > 0
      ? Math.round(
          ((attendingWithPlusOnes + declinedWithPlusOnes + maybeWithPlusOnes) /
            totalWithPlusOnes) *
            100
        )
      : 0;

  const filteredGuests = guests.filter((guest) => {
    const matchesFilter =
      filterStatus === "all" || guest.rsvpStatus === filterStatus;
    const matchesSearch =
      searchTerm === "" ||
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const addGuestToFirestore = async () => {
    if (!newGuest.name.trim() || !currentWedding) return;
    try {
      const guestId = await addGuest(currentWedding.id, newGuest);
      setGuests([...guests, { ...newGuest, id: guestId }]);
      resetForm();
      onClose();
      toast({
        title: "Guest added!",
        description: newGuest.name,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error adding guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const editGuest = (guest) => {
    setEditingGuest(guest);
    setNewGuest({
      ...guest,
      plusOneDetails: guest.plusOneDetails || {
        name: "",
        email: "",
        phone: "",
        dietaryRestrictions: "none",
        notes: "",
      },
    });
    onOpen();
  };

  const updateGuestInFirestore = async () => {
    if (!editingGuest || !currentWedding) return;
    try {
      await updateGuest(currentWedding.id, editingGuest.id, newGuest);
      setGuests(
        guests.map((g) =>
          g.id === editingGuest.id ? { ...newGuest, id: editingGuest.id } : g
        )
      );
      setEditingGuest(null);
      resetForm();
      onClose();
      toast({
        title: "Guest updated!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error updating guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const deleteGuestFromFirestore = async (guestId) => {
    if (!currentWedding) return;
    try {
      await deleteGuest(currentWedding.id, guestId);
      setGuests(guests.filter((guest) => guest.id !== guestId));
      toast({
        title: "Guest removed",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error deleting guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const resetForm = () => {
    setNewGuest({
      name: "",
      email: "",
      phone: "",
      address: "",
      rsvpStatus: "pending",
      guestType: "adult",
      plusOne: false,
      plusOneDetails: {
        name: "",
        email: "",
        phone: "",
        dietaryRestrictions: "none",
        notes: "",
      },
      dietaryRestrictions: "none",
      notes: "",
      invitedDate: new Date().toISOString().split("T")[0],
      rsvpDate: "",
      tableAssignment: "",
    });
  };

  const updateRSVP = async (guestId, status) => {
    if (!currentWedding) return;
    const guest = guests.find((g) => g.id === guestId);
    if (!guest) return;
    try {
      const updates = {
        ...guest,
        rsvpStatus: status,
        rsvpDate: new Date().toISOString().split("T")[0],
      };
      await updateGuest(currentWedding.id, guestId, updates);
      setGuests(guests.map((g) => (g.id === guestId ? updates : g)));
      toast({
        title: `RSVP updated for ${guest.name}`,
        description: `Status: ${status}`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error updating RSVP",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const getRSVPStatusColor = (status) =>
    ({ attending: "green", declined: "red", maybe: "yellow", pending: "gray" }[
      status
    ] || "gray");

  // Get invitation for a guest
  const getGuestInvitation = (guestId) => {
    return invitations.find((inv) => inv.guestId === guestId);
  };

  // Create invitation for guest
  const createGuestInvitation = async (guestId) => {
    if (!currentWedding) return;
    try {
      const invitationId = await createInvitation(currentWedding.id, guestId);
      const newInvitation = {
        id: invitationId,
        guestId,
        status: "pending",
        rsvpResponse: "pending",
        invitationCode: Math.random()
          .toString(36)
          .substring(2, 10)
          .toUpperCase(),
      };
      setInvitations([...invitations, newInvitation]);

      // Update guest's invitation status
      const updatedGuests = guests.map((g) =>
        g.id === guestId
          ? { ...g, invitationId, invitationStatus: "pending" }
          : g
      );
      setGuests(updatedGuests);

      toast({
        title: "Invitation created!",
        description: "Invitation is ready to be sent",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error creating invitation",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Open send invitation modal
  const openSendModal = (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    setSelectedInvitation(invitation);
    onSendModalOpen();
  };

  // Send invitation via WhatsApp
  const sendViaWhatsApp = async (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    const guest = guests.find((g) => g.id === invitation?.guestId);

    if (!guest || !guest.phone) {
      toast({
        title: "No phone number",
        description: "Please add a phone number for this guest first.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Clean and format phone number - remove all non-digits, then ensure country code
    let cleanPhone = guest.phone.replace(/\D/g, "");

    // If phone doesn't start with country code, assume it's a local number
    // You may need to adjust this based on your target country
    if (cleanPhone.length === 10 && !cleanPhone.startsWith("26")) {
      cleanPhone = "26" + cleanPhone; // Add Zambia country code
    }

    // If still no country code detected, prompt user
    if (cleanPhone.length < 10) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid phone number with country code.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    const message = `🎊 You're invited to ${
      currentWedding?.couple || "our"
    } wedding! 💕

Dear ${guest.name},

We would be honored to have you celebrate this special day with us.

View your invitation: ${invitationUrl}

Please RSVP when you get a chance.

With love,
${currentWedding?.couple || "The Happy Couple"} ✨`;

    // Use mobile WhatsApp URL
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");

    await markInvitationSent(invitationId, "whatsapp");
  };

  // Send invitation via Email
  const sendViaEmail = async (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    const guest = guests.find((g) => g.id === invitation?.guestId);

    if (!guest || !guest.email) {
      toast({
        title: "No email address",
        description: "Please add an email address for this guest first.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guest.email)) {
      toast({
        title: "Invalid email address",
        description: "Please enter a valid email address for this guest.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    const subject = `You're invited to ${
      currentWedding?.couple || "our"
    } wedding!`;

    // Create a cleaner email body without emojis for better compatibility
    const body = `Dear ${guest.name},

${
  currentWedding?.couple || "We"
} would be honored to have you celebrate this special day with us.

Please view your personalized wedding invitation at:
${invitationUrl}

Kindly RSVP at your earliest convenience.

With love and excitement,
${currentWedding?.couple || "The Happy Couple"}

---
This is a personalized wedding invitation. Please do not share this link as it is specifically for ${
      guest.name
    }.`;

    try {
      // Create mailto link
      const emailUrl = `mailto:${guest.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      // Try to open email client
      const mailWindow = window.open(emailUrl, "_blank");

      // Check if the window opened successfully
      if (mailWindow === null || typeof mailWindow === "undefined") {
        // If popup blocked, try location.href as fallback
        window.location.href = emailUrl;
      }

      await markInvitationSent(invitationId, "email");

      toast({
        title: "Email client opened",
        description: "Please send the email from your email client",
        status: "info",
        duration: 4000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error opening email client:", error);

      // Fallback: Copy email content to clipboard
      const emailContent = `To: ${guest.email}
Subject: ${subject}

${body}`;

      try {
        await navigator.clipboard.writeText(emailContent);
        toast({
          title: "Email copied to clipboard",
          description:
            "Email content has been copied. Paste it into your email client.",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
      } catch (clipboardError) {
        toast({
          title: "Unable to open email client",
          description:
            "Please manually send an email with the invitation link.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    }
  };

  // Mark invitation as sent
  const markInvitationSent = async (invitationId, method) => {
    if (!currentWedding) return;
    try {
      await updateInvitationStatus(currentWedding.id, invitationId, "sent", {
        sentVia: method,
      });

      const updatedInvitations = invitations.map((inv) =>
        inv.id === invitationId
          ? { ...inv, status: "sent", sentVia: method }
          : inv
      );
      setInvitations(updatedInvitations);

      const invitation = invitations.find((inv) => inv.id === invitationId);
      if (invitation) {
        const updatedGuests = guests.map((g) =>
          g.id === invitation.guestId ? { ...g, invitationStatus: "sent" } : g
        );
        setGuests(updatedGuests);
      }

      toast({
        title: "Invitation sent!",
        description: `Invitation sent via ${
          method === "whatsapp" ? "WhatsApp" : "Email"
        }`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });

      onSendModalClose();
    } catch (error) {
      toast({
        title: "Error marking invitation as sent",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Copy invitation link
  const copyInvitationLink = (invitationId) => {
    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    navigator.clipboard.writeText(invitationUrl);
    toast({
      title: "Invitation link copied!",
      description: "Share this link with your guest",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  // Delete invitation
  const removeInvitation = async (invitationId) => {
    if (!currentWedding) return;
    try {
      await deleteInvitation(currentWedding.id, invitationId);

      const invitation = invitations.find((inv) => inv.id === invitationId);
      setInvitations(invitations.filter((inv) => inv.id !== invitationId));

      if (invitation) {
        const updatedGuests = guests.map((g) =>
          g.id === invitation.guestId
            ? { ...g, invitationId: null, invitationStatus: "pending" }
            : g
        );
        setGuests(updatedGuests);
      }

      toast({
        title: "Invitation removed",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error removing invitation",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const GuestCard = ({ guest }) => {
    const invitation = getGuestInvitation(guest.id);

    return (
      <Card variant="outline">
        <CardBody>
          <VStack align="stretch" spacing={3}>
            <Flex justify="space-between" align="center">
              <Heading size="sm">{guest.name}</Heading>
              <HStack>
                <IconButton
                  icon={<EditIcon />}
                  size="sm"
                  variant="ghost"
                  colorScheme="gold"
                  onClick={() => editGuest(guest)}
                />
                <IconButton
                  icon={<DeleteIcon />}
                  size="sm"
                  variant="ghost"
                  colorScheme="red"
                  onClick={() => deleteGuestFromFirestore(guest.id)}
                />
              </HStack>
            </Flex>

            <HStack justify="space-between" align="center">
              <Menu>
                <MenuButton
                  as={Button}
                  size="xs"
                  variant="outline"
                  colorScheme={getRSVPStatusColor(guest.rsvpStatus)}
                  rightIcon={<ChevronDownIcon />}
                >
                  {guest.rsvpStatus}
                </MenuButton>
                <MenuList>
                  {rsvpStatuses.map((s) => (
                    <MenuItem key={s} onClick={() => updateRSVP(guest.id, s)}>
                      {s}
                    </MenuItem>
                  ))}
                </MenuList>
              </Menu>

              {/* Invitation Status */}
              <Badge
                colorScheme={
                  invitation
                    ? invitation.status === "sent"
                      ? "green"
                      : invitation.status === "responded"
                      ? "blue"
                      : "yellow"
                    : "gray"
                }
                size="sm"
              >
                {invitation ? invitation.status : "no invitation"}
              </Badge>
            </HStack>

            <VStack align="stretch" spacing={1} fontSize="sm">
              <HStack>
                <EmailIcon color="gray.500" /> <Text>{guest.email}</Text>
              </HStack>
              <HStack>
                <PhoneIcon color="gray.500" /> <Text>{guest.phone}</Text>
              </HStack>
            </VStack>

            <VStack align="stretch" spacing={2}>
              <HStack justify="space-between" fontSize="sm">
                <Text>Plus One:</Text>
                <Badge colorScheme={guest.plusOne ? "green" : "gray"}>
                  {guest.plusOne ? "Yes" : "No"}
                </Badge>
              </HStack>

              {/* Plus One Details */}
              {guest.plusOne && guest.plusOneDetails && (
                <VStack
                  align="stretch"
                  spacing={1}
                  borderLeft="2px solid"
                  borderColor="gray.200"
                  fontSize="xs"
                >
                  <Text fontWeight="600" color="gray.700">
                    Plus One Details:
                  </Text>
                  {guest.plusOneDetails.name && (
                    <HStack>
                      <Text color="gray.500">Name:</Text>
                      <Text>{guest.plusOneDetails.name}</Text>
                    </HStack>
                  )}
                  {guest.plusOneDetails.email && (
                    <HStack>
                      <EmailIcon color="gray.400" boxSize={3} />
                      <Text>{guest.plusOneDetails.email}</Text>
                    </HStack>
                  )}
                  {guest.plusOneDetails.phone && (
                    <HStack>
                      <PhoneIcon color="gray.400" boxSize={3} />
                      <Text>{guest.plusOneDetails.phone}</Text>
                    </HStack>
                  )}
                  {guest.plusOneDetails.dietaryRestrictions &&
                    guest.plusOneDetails.dietaryRestrictions !== "none" && (
                      <HStack>
                        <Text color="gray.500">Diet:</Text>
                        <Text>{guest.plusOneDetails.dietaryRestrictions}</Text>
                      </HStack>
                    )}
                  {guest.plusOneDetails.notes && (
                    <HStack>
                      <Text color="gray.500">Notes:</Text>
                      <Text>{guest.plusOneDetails.notes}</Text>
                    </HStack>
                  )}
                </VStack>
              )}
            </VStack>

            <HStack justify="space-between" fontSize="sm">
              <Text>Diet:</Text>
              <Text>{guest.dietaryRestrictions}</Text>
            </HStack>

            {/* Invitation Actions */}
            <VStack spacing={2}>
              {!invitation ? (
                <Button
                  size="xs"
                  colorScheme="brand"
                  leftIcon={<LinkIcon />}
                  onClick={() => createGuestInvitation(guest.id)}
                  w="full"
                >
                  Create Invitation
                </Button>
              ) : (
                <HStack spacing={2} w="full">
                  {invitation.status === "pending" && (
                    <Button
                      size="xs"
                      colorScheme="green"
                      onClick={() => openSendModal(invitation.id)}
                      flex={1}
                    >
                      Send
                    </Button>
                  )}
                  <Button
                    size="xs"
                    variant="outline"
                    leftIcon={<CopyIcon />}
                    onClick={() => copyInvitationLink(invitation.id)}
                    flex={1}
                  >
                    Copy Link
                  </Button>
                  <IconButton
                    size="xs"
                    variant="outline"
                    colorScheme="red"
                    icon={<DeleteIcon />}
                    onClick={() => removeInvitation(invitation.id)}
                  />
                </HStack>
              )}
            </VStack>
          </VStack>
        </CardBody>
      </Card>
    );
  };

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>
            Guest List Management
          </Heading>
          <Text color="gray.600">
            Manage your wedding guest list, track RSVPs, and organize seating
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 2, md: 6 }} spacing={6}>
          <Stat>
            <StatLabel>Total Attendees</StatLabel>
            <StatNumber color="brand.500">{totalWithPlusOnes}</StatNumber>
            <StatHelpText>Including plus ones</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Total Guests</StatLabel>
            <StatNumber color="brand.500">{totalGuests}</StatNumber>
            <StatHelpText>Primary guests invited</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Attending</StatLabel>
            <StatNumber color="green.500">{attending}</StatNumber>
            <StatHelpText>{attendingWithPlusOnes} total</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Declined</StatLabel>
            <StatNumber color="red.500">{declined}</StatNumber>
            <StatHelpText>{declinedWithPlusOnes} total</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Maybe</StatLabel>
            <StatNumber color="yellow.500">{maybe}</StatNumber>
            <StatHelpText>{maybeWithPlusOnes} total</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>RSVP Rate</StatLabel>
            <StatNumber color="gold.500">{rsvpRate}%</StatNumber>
            <StatHelpText>Guest responses</StatHelpText>
          </Stat>
        </SimpleGrid>

        <Card>
          <CardHeader>
            <Flex
              justify="space-between"
              align={{ base: "flex-start", sm: "center" }}
              direction={{ base: "column", sm: "row" }}
              gap={2}
            >
              <Box>
                <Heading size="md">RSVP Progress</Heading>
                <Text color="gray.600" fontSize="sm">
                  Expected attendance: {expectedAttendance} people
                </Text>
              </Box>
              <HStack wrap="wrap" justify="flex-end">
                <Menu>
                  <MenuButton
                    as={Button}
                    rightIcon={<ChevronDownIcon />}
                    leftIcon={<DownloadIcon />}
                    colorScheme="gold"
                    variant="outline"
                    size="sm"
                  >
                    Export
                  </MenuButton>
                  <MenuList>
                    <MenuItem onClick={() => {}}>Export as JSON</MenuItem>
                    <MenuItem onClick={() => {}}>Export as CSV</MenuItem>
                  </MenuList>
                </Menu>
                <Button
                  leftIcon={<AddIcon />}
                  colorScheme="gold"
                  onClick={onOpen}
                  size="sm"
                >
                  Add Guest
                </Button>
              </HStack>
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <Progress
              value={rsvpRate}
              colorScheme="gold"
              size="lg"
              rounded="md"
              mb={4}
            />
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
              <VStack spacing={1}>
                <HStack>
                  <Box w={3} h={3} bg="green.500" rounded="full" />
                  <Text fontSize="sm">{attending} Attending</Text>
                </HStack>
                <Text fontSize="xs" color="gray.500">
                  ({attendingWithPlusOnes} with plus ones)
                </Text>
              </VStack>
              <VStack spacing={1}>
                <HStack>
                  <Box w={3} h={3} bg="red.500" rounded="full" />
                  <Text fontSize="sm">{declined} Declined</Text>
                </HStack>
                <Text fontSize="xs" color="gray.500">
                  ({declinedWithPlusOnes} with plus ones)
                </Text>
              </VStack>
              <VStack spacing={1}>
                <HStack>
                  <Box w={3} h={3} bg="yellow.500" rounded="full" />
                  <Text fontSize="sm">{maybe} Maybe</Text>
                </HStack>
                <Text fontSize="xs" color="gray.500">
                  ({maybeWithPlusOnes} with plus ones)
                </Text>
              </VStack>
              <VStack spacing={1}>
                <HStack>
                  <Box w={3} h={3} bg="gray.400" rounded="full" />
                  <Text fontSize="sm">{pending} Pending</Text>
                </HStack>
                <Text fontSize="xs" color="gray.500">
                  ({pendingWithPlusOnes} with plus ones)
                </Text>
              </VStack>
            </SimpleGrid>
          </CardBody>
        </Card>

        <Card>
          <CardBody>
            <Stack direction={{ base: "column", md: "row" }} spacing={4}>
              <Input
                placeholder="Search guests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="all">All Status</option>
                {rsvpStatuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Stack>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <Heading size="md">Guest Details</Heading>
          </CardHeader>
          <CardBody>
            {isDesktop ? (
              <TableContainer>
                <Table variant="simple" size="sm">
                  <Thead>
                    <Tr>
                      <Th>Name</Th>
                      <Th>Contact</Th>
                      <Th>RSVP Status</Th>
                      <Th>Invitation</Th>
                      <Th>Plus One</Th>
                      <Th>Dietary</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {filteredGuests.map((guest) => {
                      const invitation = getGuestInvitation(guest.id);
                      return (
                        <Tr key={guest.id}>
                          <Td>
                            <VStack align="start" spacing={1}>
                              <Text fontWeight="600">{guest.name}</Text>
                              {guest.notes && (
                                <Text fontSize="xs" color="gray.500">
                                  {guest.notes}
                                </Text>
                              )}
                            </VStack>
                          </Td>
                          <Td>
                            <VStack align="start" spacing={1}>
                              <HStack>
                                <EmailIcon />
                                <Text fontSize="xs">{guest.email}</Text>
                              </HStack>
                              <HStack>
                                <PhoneIcon />
                                <Text fontSize="xs">{guest.phone}</Text>
                              </HStack>
                            </VStack>
                          </Td>
                          <Td>
                            <Menu>
                              <MenuButton
                                as={Badge}
                                colorScheme={getRSVPStatusColor(
                                  guest.rsvpStatus
                                )}
                                cursor="pointer"
                              >
                                {guest.rsvpStatus}
                              </MenuButton>
                              <MenuList>
                                {rsvpStatuses.map((s) => (
                                  <MenuItem
                                    key={s}
                                    onClick={() => updateRSVP(guest.id, s)}
                                  >
                                    {s}
                                  </MenuItem>
                                ))}
                              </MenuList>
                            </Menu>
                          </Td>
                          <Td>
                            <VStack spacing={1}>
                              <Badge
                                colorScheme={
                                  invitation
                                    ? invitation.status === "sent"
                                      ? "green"
                                      : invitation.status === "responded"
                                      ? "blue"
                                      : "yellow"
                                    : "gray"
                                }
                                size="sm"
                              >
                                {invitation ? invitation.status : "none"}
                              </Badge>
                              {!invitation ? (
                                <Button
                                  size="xs"
                                  colorScheme="brand"
                                  leftIcon={<LinkIcon />}
                                  onClick={() =>
                                    createGuestInvitation(guest.id)
                                  }
                                >
                                  Create
                                </Button>
                              ) : (
                                <HStack spacing={1}>
                                  {invitation.status === "pending" && (
                                    <Button
                                      size="xs"
                                      colorScheme="green"
                                      onClick={() =>
                                        openSendModal(invitation.id)
                                      }
                                    >
                                      Send
                                    </Button>
                                  )}
                                  <IconButton
                                    size="xs"
                                    variant="outline"
                                    icon={<CopyIcon />}
                                    onClick={() =>
                                      copyInvitationLink(invitation.id)
                                    }
                                  />
                                  <IconButton
                                    size="xs"
                                    variant="outline"
                                    colorScheme="red"
                                    icon={<DeleteIcon />}
                                    onClick={() =>
                                      removeInvitation(invitation.id)
                                    }
                                  />
                                </HStack>
                              )}
                            </VStack>
                          </Td>
                          <Td>
                            <VStack align="start" spacing={1}>
                              <Badge
                                colorScheme={guest.plusOne ? "green" : "gray"}
                              >
                                {guest.plusOne ? "Yes" : "No"}
                              </Badge>
                              {guest.plusOne && guest.plusOneDetails?.name && (
                                <Text fontSize="xs" color="gray.600">
                                  {guest.plusOneDetails.name}
                                </Text>
                              )}
                            </VStack>
                          </Td>
                          <Td>{guest.dietaryRestrictions}</Td>
                          <Td>
                            <HStack>
                              <IconButton
                                icon={<EditIcon />}
                                size="sm"
                                variant="ghost"
                                onClick={() => editGuest(guest)}
                              />
                              <IconButton
                                icon={<DeleteIcon />}
                                size="sm"
                                variant="ghost"
                                colorScheme="red"
                                onClick={() =>
                                  deleteGuestFromFirestore(guest.id)
                                }
                              />
                            </HStack>
                          </Td>
                        </Tr>
                      );
                    })}
                  </Tbody>
                </Table>
              </TableContainer>
            ) : (
              <VStack spacing={4} align="stretch">
                {filteredGuests.map((guest) => (
                  <GuestCard key={guest.id} guest={guest} />
                ))}
              </VStack>
            )}
          </CardBody>
        </Card>

        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>
              {editingGuest ? "Edit Guest" : "Add New Guest"}
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Stack direction={{ base: "column", md: "row" }} w="100%">
                  <Input
                    placeholder="Full name"
                    value={newGuest.name}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, name: e.target.value })
                    }
                  />
                  <Select
                    value={newGuest.guestType}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, guestType: e.target.value })
                    }
                  >
                    {guestTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </Select>
                </Stack>
                <Stack direction={{ base: "column", md: "row" }} w="100%">
                  <Input
                    placeholder="Email"
                    type="email"
                    value={newGuest.email}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, email: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Phone"
                    value={newGuest.phone}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, phone: e.target.value })
                    }
                  />
                </Stack>
                <Input
                  placeholder="Address"
                  value={newGuest.address}
                  onChange={(e) =>
                    setNewGuest({ ...newGuest, address: e.target.value })
                  }
                />
                <Stack direction={{ base: "column", md: "row" }} w="100%">
                  <Select
                    value={newGuest.rsvpStatus}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, rsvpStatus: e.target.value })
                    }
                  >
                    {rsvpStatuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Select>
                  <Select
                    value={newGuest.dietaryRestrictions}
                    onChange={(e) =>
                      setNewGuest({
                        ...newGuest,
                        dietaryRestrictions: e.target.value,
                      })
                    }
                  >
                    {dietaryRestrictions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </Select>
                </Stack>
                <FormControl display="flex" alignItems="center">
                  <FormLabel htmlFor="plus-one" mb="0">
                    Plus One
                  </FormLabel>
                  <Switch
                    id="plus-one"
                    isChecked={newGuest.plusOne}
                    onChange={(e) =>
                      setNewGuest({ ...newGuest, plusOne: e.target.checked })
                    }
                  />
                </FormControl>

                {/* Plus One Details - Conditionally Rendered */}
                {newGuest.plusOne && (
                  <VStack
                    spacing={4}
                    align="stretch"
                    p={4}
                    bg="gray.50"
                    rounded="md"
                    border="1px solid"
                    borderColor="gray.200"
                  >
                    <Text fontWeight="600" color="gray.700" fontSize="sm">
                      Plus One Details
                    </Text>

                    <Input
                      placeholder="Plus One Name"
                      value={newGuest.plusOneDetails?.name || ""}
                      onChange={(e) =>
                        setNewGuest({
                          ...newGuest,
                          plusOneDetails: {
                            ...(newGuest.plusOneDetails || {}),
                            name: e.target.value,
                          },
                        })
                      }
                    />

                    <Stack direction={{ base: "column", md: "row" }} w="100%">
                      <Input
                        placeholder="Plus One Email"
                        type="email"
                        value={newGuest.plusOneDetails?.email || ""}
                        onChange={(e) =>
                          setNewGuest({
                            ...newGuest,
                            plusOneDetails: {
                              ...(newGuest.plusOneDetails || {}),
                              email: e.target.value,
                            },
                          })
                        }
                      />
                      <Input
                        placeholder="Plus One Phone"
                        value={newGuest.plusOneDetails?.phone || ""}
                        onChange={(e) =>
                          setNewGuest({
                            ...newGuest,
                            plusOneDetails: {
                              ...(newGuest.plusOneDetails || {}),
                              phone: e.target.value,
                            },
                          })
                        }
                      />
                    </Stack>

                    <Select
                      value={
                        newGuest.plusOneDetails?.dietaryRestrictions || "none"
                      }
                      onChange={(e) =>
                        setNewGuest({
                          ...newGuest,
                          plusOneDetails: {
                            ...(newGuest.plusOneDetails || {}),
                            dietaryRestrictions: e.target.value,
                          },
                        })
                      }
                    >
                      {dietaryRestrictions.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </Select>

                    <Textarea
                      placeholder="Plus One Notes"
                      value={newGuest.plusOneDetails?.notes || ""}
                      onChange={(e) =>
                        setNewGuest({
                          ...newGuest,
                          plusOneDetails: {
                            ...(newGuest.plusOneDetails || {}),
                            notes: e.target.value,
                          },
                        })
                      }
                    />
                  </VStack>
                )}
                <Input
                  placeholder="Table assignment"
                  value={newGuest.tableAssignment}
                  onChange={(e) =>
                    setNewGuest({
                      ...newGuest,
                      tableAssignment: e.target.value,
                    })
                  }
                />
                <Textarea
                  placeholder="Notes"
                  value={newGuest.notes}
                  onChange={(e) =>
                    setNewGuest({ ...newGuest, notes: e.target.value })
                  }
                />
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="gold"
                onClick={
                  editingGuest ? updateGuestInFirestore : addGuestToFirestore
                }
              >
                {editingGuest ? "Update" : "Add"} Guest
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Send Invitation Modal */}
        <Modal isOpen={isSendModalOpen} onClose={onSendModalClose} size="md">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Send Invitation</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {selectedInvitation && (
                <VStack spacing={6} align="stretch">
                  <VStack spacing={2} textAlign="center">
                    <Text fontSize="lg" fontWeight="600">
                      Send invitation to{" "}
                      {
                        guests.find((g) => g.id === selectedInvitation.guestId)
                          ?.name
                      }
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Choose how you'd like to send the invitation
                    </Text>
                  </VStack>

                  <VStack spacing={4} align="stretch">
                    <Button
                      size="lg"
                      colorScheme="green"
                      leftIcon={<ChatIcon />}
                      onClick={() => sendViaWhatsApp(selectedInvitation.id)}
                      variant="solid"
                      py={6}
                    >
                      Send via WhatsApp
                    </Button>

                    <Button
                      size="lg"
                      colorScheme="blue"
                      leftIcon={<EmailIcon />}
                      onClick={() => sendViaEmail(selectedInvitation.id)}
                      variant="solid"
                      py={6}
                    >
                      Send via Email
                    </Button>
                  </VStack>

                  <Text fontSize="xs" color="gray.500" textAlign="center">
                    This will open your WhatsApp or Email app with a pre-written
                    message containing the invitation link.
                  </Text>
                </VStack>
              )}
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={onSendModalClose}>
                Cancel
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}
