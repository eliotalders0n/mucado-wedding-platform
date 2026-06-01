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
  Flex,
  Spacer,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Switch,
  Textarea,
  useToast,
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Tooltip,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Progress,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  SearchIcon,
  ViewIcon,
  EditIcon,
  DeleteIcon,
  SettingsIcon,
  CalendarIcon,
  AtSignIcon,
  CheckCircleIcon,
  WarningIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";
import { getAllWeddings } from "../../firebase/adminFirestore";
import { updateWedding, deleteWedding } from "../../firebase/firestore";
import {
  getEventDate,
  getEventDisplayName,
  getEventTypeLabel,
} from "../../data/eventTypes";

const WeddingManagement = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [weddings, setWeddings] = useState([]);
  const [filteredWeddings, setFilteredWeddings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedWedding, setSelectedWedding] = useState(null);
  const [deleteWeddingId, setDeleteWeddingId] = useState(null);

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load all events
  useEffect(() => {
    const loadWeddings = async () => {
      try {
        setLoading(true);
        const weddingsData = await getAllWeddings();
        setWeddings(weddingsData);
        setFilteredWeddings(weddingsData);
      } catch (error) {
        console.error("Error loading events:", error);
        toast({
          title: "Error Loading Events",
          description: "Could not load event data. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadWeddings();
  }, [toast]);

  // Filter events based on search and status
  useEffect(() => {
    let filtered = weddings;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (wedding) =>
          getEventDisplayName(wedding)
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          getEventTypeLabel(wedding.eventType)
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          wedding.couple?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          wedding.partnerNames
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          wedding.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          wedding.venue?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((wedding) => {
        const status = getWeddingStatus(wedding);
        return status === statusFilter;
      });
    }

    setFilteredWeddings(filtered);
  }, [searchTerm, statusFilter, weddings]);

  // Determine wedding status
  const getWeddingStatus = (wedding) => {
    if (wedding.status) return wedding.status;

    const now = new Date();
    const weddingDate = getEventDate(wedding)
      ? new Date(getEventDate(wedding))
      : null;

    if (!weddingDate) return "planning";
    if (weddingDate < now) return "completed";
    if (weddingDate > now) return "upcoming";
    return "planning";
  };

  // Get status badge color
  const getStatusBadge = (status) => {
    const colorMap = {
      planning: "gray",
      upcoming: "blue",
      active: "green",
      completed: "purple",
    };
    return colorMap[status] || "gray";
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Not set";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Handle event settings update
  const handleUpdateWedding = async (weddingId, updates) => {
    try {
      await updateWedding(weddingId, updates);

      // Update local state
      setWeddings((prev) =>
        prev.map((w) => (w.id === weddingId ? { ...w, ...updates } : w))
      );

      toast({
        title: "Event Updated",
        description: "Event settings have been updated successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onClose();
    } catch (error) {
      console.error("Error updating event:", error);
      toast({
        title: "Update Failed",
        description: "Could not update event settings. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Handle event deletion
  const handleDeleteWedding = async () => {
    try {
      await deleteWedding(deleteWeddingId);

      // Update local state
      setWeddings((prev) => prev.filter((w) => w.id !== deleteWeddingId));

      toast({
        title: "Event Deleted",
        description:
          "Event and all associated data have been permanently removed.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onDeleteClose();
      setDeleteWeddingId(null);
    } catch (error) {
      console.error("Error deleting event:", error);
      toast({
        title: "Deletion Failed",
        description: "Could not delete event. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Calculate stats
  const stats = {
    total: weddings.length,
    upcoming: weddings.filter((w) => getWeddingStatus(w) === "upcoming").length,
    completed: weddings.filter((w) => getWeddingStatus(w) === "completed")
      .length,
    planning: weddings.filter((w) => getWeddingStatus(w) === "planning").length,
    activePortals: weddings.filter((w) => w.portalEnabled).length,
    totalGuests: weddings.reduce((sum, w) => sum + (w.guestCount || 0), 0),
    totalPhotos: weddings.reduce((sum, w) => sum + (w.photoCount || 0), 0),
  };

  if (loading) {
    return (
      <Box
        minH="100vh"
        bg={bgColor}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <VStack spacing={4}>
          <Progress isIndeterminate colorScheme="blue" size="lg" w="300px" />
          <Text fontSize="lg" color="gray.600">
            Loading event data...
          </Text>
        </VStack>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <VStack spacing={6} align="stretch">
          <HStack justify="space-between" align="center">
            <VStack align="start" spacing={1}>
              <Heading size="lg">Event Management</Heading>
              <Text color="gray.600" fontSize="sm">
                Manage all events across the platform
              </Text>
            </VStack>
            <Button
              leftIcon={<DownloadIcon />}
              variant="outline"
              size="sm"
              onClick={() => {
                const csvContent =
                  "data:text/csv;charset=utf-8," +
                  "Event ID,Event Name,Event Type,Date,Venue,Status\n" +
                  weddings
                    .map(
                      (w) =>
                        `${w.id},"${getEventDisplayName(w)}","${getEventTypeLabel(w.eventType)}",${formatDate(getEventDate(w))},"${
                          w.venue || ""
                        }",${getWeddingStatus(w)}`
                    )
                    .join("\n");

                const encodedUri = encodeURI(csvContent);
                const link = document.createElement("a");
                link.setAttribute("href", encodedUri);
                link.setAttribute(
                  "download",
                  `events-export-${new Date().toISOString().slice(0, 10)}.csv`
                );
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
            >
              Export Data
            </Button>
          </HStack>

          {/* Stats Cards */}
          <SimpleGrid columns={{ base: 2, md: 6 }} spacing={4}>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Events</StatLabel>
                  <StatNumber color="blue.600">{stats.total}</StatNumber>
                  <StatHelpText>All projects</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Upcoming</StatLabel>
                  <StatNumber color="green.600">{stats.upcoming}</StatNumber>
                  <StatHelpText>Future events</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Completed</StatLabel>
                  <StatNumber color="purple.600">{stats.completed}</StatNumber>
                  <StatHelpText>Past events</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Active Portals</StatLabel>
                  <StatNumber color="orange.600">
                    {stats.activePortals}
                  </StatNumber>
                  <StatHelpText>Guest access enabled</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Guests</StatLabel>
                  <StatNumber color="teal.600">{stats.totalGuests}</StatNumber>
                  <StatHelpText>Across all events</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Photos</StatLabel>
                  <StatNumber color="pink.600">{stats.totalPhotos}</StatNumber>
                  <StatHelpText>Uploaded memories</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
          </SimpleGrid>

          {/* Filters */}
          <Card bg={cardBg}>
            <CardBody>
              <Flex gap={4} align="center" wrap="wrap">
                <InputGroup maxW="300px">
                  <InputLeftElement pointerEvents="none">
                    <SearchIcon color="gray.300" />
                  </InputLeftElement>
                  <Input
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </InputGroup>

                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  maxW="200px"
                >
                  <option value="all">All Status</option>
                  <option value="planning">Planning</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="completed">Completed</option>
                  <option value="active">Active</option>
                </Select>

                <Spacer />

                <Text fontSize="sm" color="gray.600">
                  {filteredWeddings.length} of {weddings.length} events
                </Text>
              </Flex>
            </CardBody>
          </Card>

          {/* Events Table */}
          <Card bg={cardBg} minH="50vh">
            <CardHeader>
              <Heading size="md">All Events</Heading>
            </CardHeader>
            <CardBody>
              <TableContainer>
                <Table variant="simple" size="sm">
                  <Thead>
                    <Tr>
                      <Th>Event</Th>
                      <Th>Event Date</Th>
                      <Th>Venue</Th>
                      <Th>Status</Th>
                      <Th>Portal Status</Th>
                      <Th>Progress</Th>
                      <Th>Created</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {filteredWeddings.length > 0 ? (
                      filteredWeddings.map((wedding) => (
                        <Tr key={wedding.id}>
                          <Td>
                            <VStack align="start" spacing={0}>
                              <Text fontWeight="600" fontSize="sm">
                                {getEventDisplayName(wedding) || "Unnamed Event"}
                              </Text>
                              <Text fontSize="xs" color="gray.500">
                                {getEventTypeLabel(wedding.eventType)}
                              </Text>
                              <Text fontSize="xs" color="gray.500">
                                ID: {wedding.id.slice(0, 8)}...
                              </Text>
                            </VStack>
                          </Td>
                          <Td>
                            <Text fontSize="sm">
                              {formatDate(getEventDate(wedding))}
                            </Text>
                          </Td>
                          <Td>
                            <Text fontSize="sm">
                              {wedding.venue || "Not specified"}
                            </Text>
                          </Td>
                          <Td>
                            <Badge
                              colorScheme={getStatusBadge(
                                getWeddingStatus(wedding)
                              )}
                              size="sm"
                            >
                              {getWeddingStatus(wedding)}
                            </Badge>
                          </Td>
                          <Td>
                            <VStack align="start" spacing={1}>
                              <Badge
                                colorScheme={
                                  wedding.portalEnabled ? "green" : "red"
                                }
                                size="sm"
                              >
                                {wedding.portalEnabled ? "Active" : "Disabled"}
                              </Badge>
                              <HStack spacing={1}>
                                {wedding.allowPhotoUploads && (
                                  <Tooltip label="Photo uploads enabled">
                                    <CheckCircleIcon
                                      color="green.500"
                                      boxSize={3}
                                    />
                                  </Tooltip>
                                )}
                                {wedding.allowPhotoViewing && (
                                  <Tooltip label="Photo viewing enabled">
                                    <ViewIcon color="blue.500" boxSize={3} />
                                  </Tooltip>
                                )}
                                {wedding.guestCodeRequired && (
                                  <Tooltip label="Access code required">
                                    <Text fontSize="xs" color="orange.500">
                                      🔒
                                    </Text>
                                  </Tooltip>
                                )}
                              </HStack>
                            </VStack>
                          </Td>
                          <Td>
                            <VStack align="start" spacing={1}>
                              <Progress
                                value={wedding.planningProgress || 0}
                                size="sm"
                                colorScheme="blue"
                                w="60px"
                              />
                              <Text fontSize="xs" color="gray.600">
                                {wedding.planningProgress || 0}% complete
                              </Text>
                              <HStack spacing={1}>
                                <Text fontSize="xs" color="gray.500">
                                  {wedding.completedTasks || 0}/
                                  {wedding.totalTasks || 0} tasks
                                </Text>
                              </HStack>
                            </VStack>
                          </Td>
                          <Td>
                            <Text fontSize="sm" color="gray.600">
                              {formatDate(wedding.createdAt)}
                            </Text>
                          </Td>
                          <Td>
                            <Menu>
                              <MenuButton
                                as={IconButton}
                                icon={<ChevronDownIcon />}
                                variant="ghost"
                                size="sm"
                                aria-label="Event actions"
                              />
                              <MenuList>
                                <MenuItem
                                  icon={<ViewIcon />}
                                  onClick={() =>
                                    window.open(
                                      `/portal/${wedding.id}`,
                                      "_blank"
                                    )
                                  }
                                >
                                  View Portal
                                </MenuItem>
                                <MenuItem
                                  icon={<SettingsIcon />}
                                  onClick={() => {
                                    setSelectedWedding(wedding);
                                    onOpen();
                                  }}
                                >
                                  Settings
                                </MenuItem>
                                <MenuItem
                                  icon={<ExternalLinkIcon />}
                                  onClick={() =>
                                    window.open(
                                      `/planning/dashboard?wedding=${wedding.id}`,
                                      "_blank"
                                    )
                                  }
                                >
                                  Planning Dashboard
                                </MenuItem>
                                <MenuItem
                                  icon={<AtSignIcon />}
                                  onClick={() => {
                                    toast({
                                      title: "Feature Coming Soon",
                                      description:
                                        "Guest management for this event",
                                      status: "info",
                                      duration: 2000,
                                      isClosable: true,
                                    });
                                  }}
                                >
                                  Manage Guests ({wedding.guestCount || 0})
                                </MenuItem>
                                <MenuItem
                                  icon={<CalendarIcon />}
                                  onClick={() => {
                                    toast({
                                      title: "Feature Coming Soon",
                                      description:
                                        "Event timeline and schedule",
                                      status: "info",
                                      duration: 2000,
                                      isClosable: true,
                                    });
                                  }}
                                >
                                  Timeline & Tasks
                                </MenuItem>
                                <Divider />
                                <MenuItem
                                  icon={<DeleteIcon />}
                                  color="red.500"
                                  onClick={() => {
                                    setDeleteWeddingId(wedding.id);
                                    onDeleteOpen();
                                  }}
                                >
                                  Delete Event
                                </MenuItem>
                              </MenuList>
                            </Menu>
                          </Td>
                        </Tr>
                      ))
                    ) : (
                      <Tr>
                        <Td colSpan={8} textAlign="center" py={8}>
                          <VStack spacing={2}>
                            <CalendarIcon boxSize={8} color="gray.400" />
                            <Text color="gray.500">
                              {searchTerm || statusFilter !== "all"
                                ? "No events match your filters"
                                : "No events found"}
                            </Text>
                          </VStack>
                        </Td>
                      </Tr>
                    )}
                  </Tbody>
                </Table>
              </TableContainer>
            </CardBody>
          </Card>
        </VStack>

        {/* Event Settings Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Event Settings</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {selectedWedding && (
                <VStack spacing={4} align="stretch">
                  <FormControl>
                    <FormLabel fontWeight="600">Event Details</FormLabel>
                    <Text fontSize="sm" color="gray.600" mb={2}>
                      {getEventDisplayName(selectedWedding) || "Unnamed Event"}
                    </Text>
                  </FormControl>

                  <FormControl>
                    <HStack justify="space-between">
                      <FormLabel htmlFor="portal-enabled">
                        Guest Portal
                      </FormLabel>
                      <Switch
                        id="portal-enabled"
                        isChecked={selectedWedding.portalEnabled}
                        onChange={(e) =>
                          setSelectedWedding({
                            ...selectedWedding,
                            portalEnabled: e.target.checked,
                          })
                        }
                      />
                    </HStack>
                    <Text fontSize="xs" color="gray.500">
                      Enable or disable the guest portal for this event
                    </Text>
                  </FormControl>

                  <FormControl>
                    <HStack justify="space-between">
                      <FormLabel htmlFor="guest-code-required">
                        Access Code Required
                      </FormLabel>
                      <Switch
                        id="guest-code-required"
                        isChecked={selectedWedding.guestCodeRequired}
                        onChange={(e) =>
                          setSelectedWedding({
                            ...selectedWedding,
                            guestCodeRequired: e.target.checked,
                          })
                        }
                      />
                    </HStack>
                  </FormControl>

                  <FormControl>
                    <HStack justify="space-between">
                      <FormLabel htmlFor="allow-uploads">
                        Photo Uploads
                      </FormLabel>
                      <Switch
                        id="allow-uploads"
                        isChecked={selectedWedding.allowPhotoUploads}
                        onChange={(e) =>
                          setSelectedWedding({
                            ...selectedWedding,
                            allowPhotoUploads: e.target.checked,
                          })
                        }
                      />
                    </HStack>
                  </FormControl>

                  <FormControl>
                    <HStack justify="space-between">
                      <FormLabel htmlFor="allow-viewing">
                        Photo Viewing
                      </FormLabel>
                      <Switch
                        id="allow-viewing"
                        isChecked={selectedWedding.allowPhotoViewing}
                        onChange={(e) =>
                          setSelectedWedding({
                            ...selectedWedding,
                            allowPhotoViewing: e.target.checked,
                          })
                        }
                      />
                    </HStack>
                  </FormControl>

                  <FormControl>
                    <FormLabel>Portal Message</FormLabel>
                    <Textarea
                      placeholder="Welcome message for guests..."
                      value={selectedWedding.portalMessage || ""}
                      onChange={(e) =>
                        setSelectedWedding({
                          ...selectedWedding,
                          portalMessage: e.target.value,
                        })
                      }
                      size="sm"
                    />
                  </FormControl>
                </VStack>
              )}
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="blue"
                onClick={() =>
                  handleUpdateWedding(selectedWedding.id, selectedWedding)
                }
              >
                Save Changes
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Delete Confirmation Dialog */}
        <AlertDialog
          isOpen={isDeleteOpen}
          onClose={onDeleteClose}
          leastDestructiveRef={undefined}
        >
          <AlertDialogOverlay>
            <AlertDialogContent>
              <AlertDialogHeader fontSize="lg" fontWeight="bold">
                Delete Event
              </AlertDialogHeader>
              <AlertDialogBody>
                <VStack align="start" spacing={3}>
                  <Text>Are you sure you want to delete this event?</Text>
                  <Box p={3} bg="red.50" borderRadius="md" w="full">
                    <HStack>
                      <WarningIcon color="red.500" />
                      <Text fontSize="sm" color="red.700">
                        This action cannot be undone. All associated data
                        including guests, photos, tasks, and invitations will be
                        permanently deleted.
                      </Text>
                    </HStack>
                  </Box>
                </VStack>
              </AlertDialogBody>
              <AlertDialogFooter>
                <Button onClick={onDeleteClose}>Cancel</Button>
                <Button colorScheme="red" onClick={handleDeleteWedding} ml={3}>
                  Delete
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialogOverlay>
        </AlertDialog>
      </Container>
    </Box>
  );
};

export default WeddingManagement;
