import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Text,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Switch,
  FormControl,
  FormLabel,
  Textarea,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Icon,
  useToast,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
  Grid,
  Image,
  Alert,
  AlertIcon,
  Divider,
  IconButton,
  Code,
  Flex,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Progress,
} from "@chakra-ui/react";
import {
  SearchIcon,
  ViewIcon,
  EditIcon,
  SettingsIcon,
  DownloadIcon,
  AttachmentIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  ExternalLinkIcon,
  EmailIcon,
  PhoneIcon,
} from "@chakra-ui/icons";
import {
  getAllWeddings,
  getGuestInteractions,
  getAllPhotos,
} from "../../firebase/adminFirestore";
import { getGuests, getPhotos } from "../../firebase/firestore";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

const GuestExperienceManagement = () => {
  const toast = useToast();
  const {
    isOpen: isGuestDetailsOpen,
    onOpen: onGuestDetailsOpen,
    onClose: onGuestDetailsClose,
  } = useDisclosure();

  const [loading, setLoading] = useState(true);
  const [selectedWedding, setSelectedWedding] = useState("all");
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [weddings, setWeddings] = useState([]);

  const [guestStats, setGuestStats] = useState({
    totalGuests: 0,
    activeGuests: 0,
    totalPhotos: 0,
    totalInteractions: 0,
    rsvpStats: {
      confirmed: 0,
      pending: 0,
      declined: 0,
    },
    engagementRate: 0,
  });

  const [guests, setGuests] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  useEffect(() => {
    loadGuestData();
  }, [selectedWedding]);

  const loadGuestData = async () => {
    try {
      setLoading(true);
      const weddingsData = await getAllWeddings();
      setWeddings(weddingsData);

      let allGuests = [];
      let allPhotos = [];

      if (selectedWedding !== "all") {
        // Load data for specific wedding
        const [guestsData, photosData] = await Promise.all([
          getGuests(selectedWedding),
          getPhotos(selectedWedding),
        ]);

        allGuests = guestsData.map((guest) => ({
          ...guest,
          weddingId: selectedWedding,
          weddingTitle:
            weddingsData.find((w) => w.id === selectedWedding)?.title ||
            weddingsData.find((w) => w.id === selectedWedding)?.partnerNames ||
            "Unknown Wedding",
        }));
        allPhotos = photosData;
      } else {
        // Load data from all weddings
        const guestPromises = weddingsData.map(async (wedding) => {
          try {
            const [guestsData, photosData] = await Promise.all([
              getGuests(wedding.id),
              getPhotos(wedding.id),
            ]);

            const weddingGuests = guestsData.map((guest) => ({
              ...guest,
              weddingId: wedding.id,
              weddingTitle:
                wedding.title || wedding.partnerNames || "Unknown Wedding",
            }));

            return { guests: weddingGuests, photos: photosData };
          } catch (error) {
            console.error(
              `Error loading data for wedding ${wedding.id}:`,
              error
            );
            return { guests: [], photos: [] };
          }
        });

        const results = await Promise.all(guestPromises);
        allGuests = results.flatMap((result) => result.guests);
        allPhotos = results.flatMap((result) => result.photos);
      }

      // Calculate guest statistics
      const totalGuests = allGuests.length;
      const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const activeGuests = allGuests.filter(
        (g) => g.lastActivity && new Date(g.lastActivity) > sevenDaysAgo
      ).length;
      const totalPhotos = allPhotos.length;

      // Calculate RSVP stats
      const rsvpStats = {
        confirmed: allGuests.filter((g) => g.rsvpStatus === "attending").length,
        pending: allGuests.filter((g) => g.rsvpStatus === "pending").length,
        declined: allGuests.filter((g) => g.rsvpStatus === "declined").length,
      };

      const totalInteractions =
        totalPhotos + allGuests.filter((g) => g.lastActivity).length;
      const engagementRate =
        totalGuests > 0 ? Math.round((activeGuests / totalGuests) * 100) : 0;

      setGuestStats({
        totalGuests,
        activeGuests,
        totalPhotos,
        totalInteractions,
        rsvpStats,
        engagementRate,
      });

      setGuests(allGuests);
      setPhotos(allPhotos);
    } catch (error) {
      console.error("Error loading guest data:", error);
      toast({
        title: "Error",
        description: "Failed to load guest experience data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter guests
  useEffect(() => {
    let filtered = guests;

    if (searchTerm) {
      filtered = filtered.filter(
        (guest) =>
          guest.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          guest.guestName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          guest.weddingTitle
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          guest.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((guest) => guest.rsvpStatus === filterStatus);
    }

    setFilteredGuests(filtered);
  }, [guests, searchTerm, filterStatus]);

  const handleTogglePortalAccess = async (weddingId, enabled) => {
    try {
      // Update the wedding document with portalEnabled field
      const weddingRef = doc(db, "weddings", weddingId);
      await updateDoc(weddingRef, {
        portalEnabled: enabled,
        updatedAt: new Date(),
      });

      toast({
        title: "Portal Access Updated",
        description: `Portal access has been ${
          enabled ? "enabled" : "disabled"
        } for this wedding`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadGuestData();
    } catch (error) {
      console.error("Error updating portal access:", error);
      toast({
        title: "Error",
        description: "Failed to update portal access",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleViewGuestDetails = (guest) => {
    setSelectedGuest(guest);
    onGuestDetailsOpen();
  };

  const getPortalUrl = (weddingId) => {
    return `${window.location.origin}/portal/${weddingId}`;
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied!`,
      status: "success",
      duration: 2000,
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "attending":
        return "green";
      case "declined":
        return "red";
      case "pending":
        return "yellow";
      case "maybe":
        return "orange";
      default:
        return "gray";
    }
  };

  const formatLastActivity = (date) => {
    if (!date) return "Never";
    const now = new Date();
    const diff = now - new Date(date);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return new Date(date).toLocaleDateString();
  };

  // Guest Details Modal Component
  const GuestDetailsModal = () => (
    <Modal isOpen={isGuestDetailsOpen} onClose={onGuestDetailsClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <HStack>
            <Text>👤</Text>
            <VStack align="start" spacing={0}>
              <Text>
                {selectedGuest?.name ||
                  selectedGuest?.guestName ||
                  "Guest Details"}
              </Text>
              <Text fontSize="sm" color="gray.600">
                {selectedGuest?.weddingTitle || "Wedding Guest"}
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {selectedGuest && (
            <VStack spacing={4} align="stretch">
              <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Contact Information
                  </Text>
                  <VStack align="start" spacing={2}>
                    {selectedGuest.email && (
                      <HStack>
                        <Icon as={EmailIcon} color="blue.500" />
                        <Text fontSize="sm">{selectedGuest.email}</Text>
                      </HStack>
                    )}
                    {selectedGuest.phone && (
                      <HStack>
                        <Icon as={PhoneIcon} color="green.500" />
                        <Text fontSize="sm">{selectedGuest.phone}</Text>
                      </HStack>
                    )}
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    RSVP Status
                  </Text>
                  <VStack align="start" spacing={2}>
                    <Badge
                      colorScheme={getStatusColor(selectedGuest.rsvpStatus)}
                      size="lg"
                    >
                      {selectedGuest.rsvpStatus || "pending"}
                    </Badge>
                    <Text fontSize="sm" color="gray.600">
                      Last activity:{" "}
                      {formatLastActivity(selectedGuest.lastActivity)}
                    </Text>
                  </VStack>
                </Box>
              </Grid>

              <Box>
                <Text fontWeight="semibold" mb={2}>
                  Guest Activity
                </Text>
                <SimpleGrid columns={2} spacing={4}>
                  <Box p={3} bg="blue.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="blue.600">
                      {selectedGuest.photosUploaded || 0}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Photos Shared
                    </Text>
                  </Box>
                  <Box p={3} bg="green.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="green.600">
                      {selectedGuest.portalVisits || 0}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Portal Visits
                    </Text>
                  </Box>
                </SimpleGrid>
              </Box>

              {selectedGuest.notes && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Notes
                  </Text>
                  <Text
                    fontSize="sm"
                    color="gray.600"
                    p={3}
                    bg="gray.50"
                    borderRadius="md"
                  >
                    {selectedGuest.notes}
                  </Text>
                </Box>
              )}
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={onGuestDetailsClose}>
            Close
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <HStack mb={6} justify="space-between">
          <VStack align="start" spacing={1}>
            <Heading size="lg">Guest Experience Management</Heading>
            <Text color="gray.600">
              Manage guest interactions, portal access, and wedding experiences
            </Text>
          </VStack>
          <HStack spacing={3}>
            <Badge colorScheme="blue" fontSize="sm" px={3} py={1}>
              {guestStats.totalGuests} total guests • {guestStats.totalPhotos}{" "}
              photos
            </Badge>
          </HStack>
        </HStack>

        {/* Wedding Filter */}
        <Card bg={cardBg} mb={6}>
          <CardBody>
            <HStack spacing={4} align="center">
              <Text fontWeight="semibold" fontSize="sm">
                Filter by Wedding:
              </Text>
              <Select
                value={selectedWedding}
                onChange={(e) => setSelectedWedding(e.target.value)}
                maxW="400px"
              >
                <option value="all">All Weddings</option>
                {weddings.map((wedding) => (
                  <option key={wedding.id} value={wedding.id}>
                    {wedding.title ||
                      wedding.partnerNames ||
                      `Wedding ${wedding.id.substring(0, 8)}`}
                    {wedding.date &&
                      ` - ${new Date(wedding.date).toLocaleDateString()}`}
                  </option>
                ))}
              </Select>
              {selectedWedding !== "all" && (
                <Badge colorScheme="blue" variant="subtle">
                  {guestStats.totalGuests} guests • {guestStats.totalPhotos}{" "}
                  photos
                </Badge>
              )}
            </HStack>
          </CardBody>
        </Card>

        {/* Guest Experience Stats */}
        <SimpleGrid columns={{ base: 2, md: 3, lg: 5 }} spacing={4} mb={6}>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Total Guests</StatLabel>
                <StatNumber fontSize="lg" color="blue.600">
                  {guestStats.totalGuests?.toLocaleString()}
                </StatNumber>
                <StatHelpText>
                  {selectedWedding !== "all"
                    ? "For this wedding"
                    : "Across all weddings"}
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Active Guests</StatLabel>
                <StatNumber fontSize="lg" color="green.600">
                  {guestStats.activeGuests}
                </StatNumber>
                <StatHelpText>Active in last 7 days</StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">RSVP Confirmed</StatLabel>
                <StatNumber fontSize="lg" color="purple.600">
                  {guestStats.rsvpStats.confirmed}
                </StatNumber>
                <StatHelpText>
                  {guestStats.rsvpStats.pending} pending •{" "}
                  {guestStats.rsvpStats.declined} declined
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Photos Shared</StatLabel>
                <StatNumber fontSize="lg" color="orange.600">
                  {guestStats.totalPhotos}
                </StatNumber>
                <StatHelpText>By guests</StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Engagement Rate</StatLabel>
                <StatNumber
                  fontSize="lg"
                  color={
                    guestStats.engagementRate >= 70
                      ? "green.600"
                      : guestStats.engagementRate >= 40
                      ? "orange.600"
                      : "red.600"
                  }
                >
                  {guestStats.engagementRate}%
                </StatNumber>
                <StatHelpText>Guest participation</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Alert if specific wedding portal is disabled */}
        {selectedWedding !== "all" &&
          weddings.find((w) => w.id === selectedWedding) &&
          !weddings.find((w) => w.id === selectedWedding)?.portalEnabled && (
            <Alert status="info" mb={6} borderRadius="lg">
              <AlertIcon />
              <Text>
                Guest portal is disabled for this wedding. Enable it to allow
                guests to access and interact with the portal.
              </Text>
            </Alert>
          )}

        {/* Main Content with Tabs */}
        <Tabs
          index={activeTab}
          onChange={setActiveTab}
          variant="line"
          colorScheme="blue"
        >
          <TabList>
            <Tab>Guest List</Tab>
            <Tab>Photo Gallery</Tab>
            <Tab>Portal Access</Tab>
          </TabList>

          <TabPanels>
            {/* Guest List Tab */}
            <TabPanel p={0} mt={6}>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack justify="space-between">
                    <Heading size="md">Guest Management</Heading>
                    <HStack spacing={2}>
                      <Button size="sm" leftIcon={<DownloadIcon />}>
                        Export
                      </Button>
                    </HStack>
                  </HStack>
                </CardHeader>
                <CardBody>
                  {/* Search and Filter */}
                  <HStack mb={4} spacing={4}>
                    <InputGroup flex={1}>
                      <InputLeftElement>
                        <SearchIcon color="gray.400" />
                      </InputLeftElement>
                      <Input
                        placeholder="Search guests..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </InputGroup>
                    <Select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      maxW="200px"
                    >
                      <option value="all">All Status</option>
                      <option value="attending">Confirmed</option>
                      <option value="pending">Pending</option>
                      <option value="declined">Declined</option>
                      <option value="maybe">Maybe</option>
                    </Select>
                  </HStack>

                  <TableContainer>
                    <Table variant="simple" size="sm">
                      <Thead>
                        <Tr>
                          <Th>Guest</Th>
                          <Th>Wedding</Th>
                          <Th>RSVP Status</Th>
                          <Th>Last Activity</Th>
                          <Th>Actions</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {loading ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              Loading guest data...
                            </Td>
                          </Tr>
                        ) : filteredGuests.length === 0 ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              <Text color="gray.500">No guests found</Text>
                            </Td>
                          </Tr>
                        ) : (
                          filteredGuests.map((guest, index) => (
                            <Tr key={index}>
                              <Td>
                                <VStack align="start" spacing={0}>
                                  <Text fontSize="sm" fontWeight="semibold">
                                    {guest.name ||
                                      guest.guestName ||
                                      "Unknown Guest"}
                                  </Text>
                                  {guest.email && (
                                    <Text fontSize="xs" color="gray.600">
                                      {guest.email}
                                    </Text>
                                  )}
                                </VStack>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {guest.weddingTitle || "Unknown Wedding"}
                                </Text>
                              </Td>
                              <Td>
                                <Badge
                                  colorScheme={getStatusColor(guest.rsvpStatus)}
                                  size="sm"
                                >
                                  {guest.rsvpStatus || "pending"}
                                </Badge>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {formatLastActivity(guest.lastActivity)}
                                </Text>
                              </Td>
                              <Td>
                                <Button
                                  size="xs"
                                  variant="ghost"
                                  leftIcon={<ViewIcon />}
                                  onClick={() => handleViewGuestDetails(guest)}
                                >
                                  View
                                </Button>
                              </Td>
                            </Tr>
                          ))
                        )}
                      </Tbody>
                    </Table>
                  </TableContainer>
                </CardBody>
              </Card>
            </TabPanel>

            {/* Photo Gallery Tab */}
            <TabPanel p={0} mt={6}>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack justify="space-between">
                    <Heading size="md">Guest Photos</Heading>
                    <HStack spacing={2}>
                      <Badge colorScheme="blue">{photos.length} photos</Badge>
                    </HStack>
                  </HStack>
                </CardHeader>
                <CardBody>
                  {loading ? (
                    <Text textAlign="center" py={8}>
                      Loading photos...
                    </Text>
                  ) : photos.length === 0 ? (
                    <Box textAlign="center" py={12}>
                      <Text color="gray.500" fontSize="lg" mb={2}>
                        No photos uploaded yet
                      </Text>
                      <Text color="gray.400" fontSize="sm">
                        Photos uploaded by guests will appear here
                      </Text>
                    </Box>
                  ) : (
                    <SimpleGrid columns={{ base: 2, md: 4, lg: 6 }} spacing={4}>
                      {photos.slice(0, 24).map((photo, index) => (
                        <Box
                          key={index}
                          position="relative"
                          borderRadius="md"
                          overflow="hidden"
                          bg="gray.100"
                          aspectRatio="1"
                        >
                          <Image
                            src={photo.downloadURL || photo.src}
                            alt={`Guest photo ${index + 1}`}
                            objectFit="cover"
                            w="100%"
                            h="100%"
                          />
                          <Box
                            position="absolute"
                            bottom={0}
                            left={0}
                            right={0}
                            bg="blackAlpha.700"
                            p={2}
                          >
                            <Text color="white" fontSize="xs" noOfLines={1}>
                              {photo.uploadedBy || "Guest"}
                            </Text>
                          </Box>
                        </Box>
                      ))}
                    </SimpleGrid>
                  )}

                  {photos.length > 24 && (
                    <Box textAlign="center" mt={6}>
                      <Text color="gray.600" fontSize="sm">
                        Showing 24 of {photos.length} photos
                      </Text>
                    </Box>
                  )}
                </CardBody>
              </Card>
            </TabPanel>

            {/* Portal Access Tab */}
            <TabPanel p={0} mt={6}>
              <VStack spacing={6}>
                {selectedWedding !== "all" && (
                  <Card bg={cardBg} w="full">
                    <CardHeader>
                      <Heading size="md">Portal Access Control</Heading>
                    </CardHeader>
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        <HStack justify="space-between">
                          <Box>
                            <Text fontWeight="semibold">Portal Status</Text>
                            <Text fontSize="sm" color="gray.600">
                              Control guest access to this wedding portal
                            </Text>
                          </Box>
                          <Switch
                            isChecked={
                              weddings.find((w) => w.id === selectedWedding)
                                ?.portalEnabled
                            }
                            onChange={(e) =>
                              handleTogglePortalAccess(
                                selectedWedding,
                                e.target.checked
                              )
                            }
                            colorScheme="blue"
                            size="lg"
                          />
                        </HStack>

                        <Divider />

                        <Box>
                          <Text fontWeight="semibold" mb={2}>
                            Portal URL
                          </Text>
                          <HStack>
                            <Code
                              flex={1}
                              p={3}
                              fontSize="sm"
                              bg="gray.100"
                              borderRadius="md"
                            >
                              {getPortalUrl(selectedWedding)}
                            </Code>
                            <IconButton
                              icon={<CopyIcon />}
                              onClick={() =>
                                copyToClipboard(
                                  getPortalUrl(selectedWedding),
                                  "Portal URL"
                                )
                              }
                              title="Copy URL"
                            />
                            <IconButton
                              icon={<ExternalLinkIcon />}
                              onClick={() =>
                                window.open(
                                  getPortalUrl(selectedWedding),
                                  "_blank"
                                )
                              }
                              title="Open Portal"
                            />
                          </HStack>
                        </Box>

                        <Box>
                          <Text fontWeight="semibold" mb={2}>
                            Access Statistics
                          </Text>
                          <SimpleGrid columns={3} spacing={4}>
                            <Box
                              p={3}
                              bg="blue.50"
                              borderRadius="md"
                              textAlign="center"
                            >
                              <Text
                                fontSize="lg"
                                fontWeight="bold"
                                color="blue.600"
                              >
                                {guestStats.totalGuests}
                              </Text>
                              <Text fontSize="sm" color="gray.600">
                                Total Guests
                              </Text>
                            </Box>
                            <Box
                              p={3}
                              bg="green.50"
                              borderRadius="md"
                              textAlign="center"
                            >
                              <Text
                                fontSize="lg"
                                fontWeight="bold"
                                color="green.600"
                              >
                                {guestStats.activeGuests}
                              </Text>
                              <Text fontSize="sm" color="gray.600">
                                Active Users
                              </Text>
                            </Box>
                            <Box
                              p={3}
                              bg="purple.50"
                              borderRadius="md"
                              textAlign="center"
                            >
                              <Text
                                fontSize="lg"
                                fontWeight="bold"
                                color="purple.600"
                              >
                                {guestStats.totalPhotos}
                              </Text>
                              <Text fontSize="sm" color="gray.600">
                                Photos Uploaded
                              </Text>
                            </Box>
                          </SimpleGrid>
                        </Box>
                      </VStack>
                    </CardBody>
                  </Card>
                )}

                <Card bg={cardBg} w="full">
                  <CardHeader>
                    <Heading size="md">Wedding Portals Overview</Heading>
                  </CardHeader>
                  <CardBody>
                    <VStack spacing={3}>
                      {weddings.map((wedding) => (
                        <Box
                          key={wedding.id}
                          p={4}
                          border="1px"
                          borderColor="gray.200"
                          borderRadius="md"
                          w="full"
                        >
                          <HStack justify="space-between">
                            <VStack align="start" spacing={1}>
                              <Text fontWeight="semibold">
                                {wedding.couple ||
                                  wedding.partnerNames ||
                                  `Wedding ${wedding.id.substring(0, 8)}`}
                              </Text>
                              <Text fontSize="sm" color="gray.600">
                                {wedding.date
                                  ? new Date(wedding.date).toLocaleDateString()
                                  : "No date set"}
                              </Text>
                            </VStack>
                            <HStack spacing={3}>
                              <Badge
                                colorScheme={
                                  wedding.portalEnabled ? "green" : "red"
                                }
                              >
                                {wedding.portalEnabled ? "Active" : "Disabled"}
                              </Badge>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedWedding(wedding.id)}
                              >
                                Manage
                              </Button>
                            </HStack>
                          </HStack>

                          {wedding.portalEnabled && (
                            <Box
                              mt={3}
                              pt={3}
                              borderTop="1px"
                              borderColor="gray.100"
                            >
                              <HStack
                                spacing={6}
                                fontSize="sm"
                                color="gray.600"
                              >
                                <Text>👥 {wedding.guestCount || 0} guests</Text>
                                <Text>
                                  📸 {wedding.photosCount || 0} photos
                                </Text>
                                <Text>
                                  ⚡ {wedding.portalVisits || 0} visits
                                </Text>
                              </HStack>
                            </Box>
                          )}
                        </Box>
                      ))}
                    </VStack>
                  </CardBody>
                </Card>
              </VStack>
            </TabPanel>
          </TabPanels>
        </Tabs>

        {/* Guest Details Modal */}
        <GuestDetailsModal />
      </Container>
    </Box>
  );
};

export default GuestExperienceManagement;
