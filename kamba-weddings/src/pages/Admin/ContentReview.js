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
  Image,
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
  Grid,
  GridItem,
  AspectRatio,
  Skeleton,
  Center,
  Spinner,
  Alert,
  AlertIcon,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  ButtonGroup,
} from "@chakra-ui/react";
import {
  SearchIcon,
  ViewIcon,
  DeleteIcon,
  CheckIcon,
  CloseIcon,
  WarningIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ChevronDownIcon,
  CalendarIcon,
  TimeIcon,
  InfoIcon,
  StarIcon,
} from "@chakra-ui/icons";
import {
  getAllPhotos,
  getFlaggedPhotos,
  getPhotosByStatus,
  getContentModerationStats,
  updatePhotoModerationStatus,
  deletePhotoAdmin,
} from "../../firebase/adminFirestore";

const ContentReview = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [photos, setPhotos] = useState([]);
  const [filteredPhotos, setFilteredPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [deletePhotoId, setDeletePhotoId] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    flagged: 0,
    approved: 0,
    rejected: 0,
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load content moderation data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        // Load stats and photos in parallel
        const [statsData, photosData] = await Promise.all([
          getContentModerationStats(),
          loadPhotosByTab(activeTab),
        ]);

        setStats(statsData);
        setPhotos(photosData);
        setFilteredPhotos(photosData);
      } catch (error) {
        console.error("Error loading content review data:", error);
        toast({
          title: "Error Loading Data",
          description: "Could not load content review data. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [activeTab, toast]);

  // Load photos based on selected tab
  const loadPhotosByTab = async (tabIndex) => {
    switch (tabIndex) {
      case 0: // All Photos
        return await getAllPhotos(100);
      case 1: // Pending Review
        return await getPhotosByStatus("pending");
      case 2: // Flagged Content
        return await getFlaggedPhotos();
      case 3: // Approved
        return await getPhotosByStatus("approved");
      case 4: // Rejected
        return await getPhotosByStatus("rejected");
      default:
        return await getAllPhotos(100);
    }
  };

  // Handle tab change
  const handleTabChange = async (index) => {
    setActiveTab(index);
    setLoading(true);
    try {
      const photosData = await loadPhotosByTab(index);
      setPhotos(photosData);
      setFilteredPhotos(photosData);
    } catch (error) {
      console.error("Error loading photos for tab:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter photos based on search and filters
  useEffect(() => {
    let filtered = photos;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (photo) =>
          photo.caption?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          photo.uploadedBy?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          photo.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((photo) => {
        const status = photo.moderationStatus || "pending";
        return status === statusFilter;
      });
    }

    // Apply source filter
    if (sourceFilter !== "all") {
      filtered = filtered.filter((photo) => {
        if (sourceFilter === "guest") return photo.uploadedBy !== "admin";
        if (sourceFilter === "admin") return photo.uploadedBy === "admin";
        return true;
      });
    }

    setFilteredPhotos(filtered);
  }, [searchTerm, statusFilter, sourceFilter, photos]);

  // Get status badge color
  const getStatusBadge = (status) => {
    const colorMap = {
      pending: "yellow",
      approved: "green",
      rejected: "red",
      flagged: "orange",
    };
    return colorMap[status] || "gray";
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Unknown";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Handle photo moderation
  const handleModeratePhoto = async (photoPath, action, reason = "") => {
    try {
      const updates = {
        moderationStatus: action,
        moderatedBy: "admin", // In real app, use actual admin user ID
        moderationReason: reason,
      };

      if (action === "flagged") {
        updates.flagged = true;
        updates.flaggedReason = reason;
      }

      await updatePhotoModerationStatus(photoPath, updates);

      // Update local state
      setPhotos((prev) =>
        prev.map((p) =>
          p.path === photoPath ? { ...p, ...updates } : p
        )
      );

      // Refresh stats
      const newStats = await getContentModerationStats();
      setStats(newStats);

      toast({
        title: "Photo Moderated",
        description: `Photo has been ${action} successfully.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onClose();
    } catch (error) {
      console.error("Error moderating photo:", error);
      toast({
        title: "Moderation Failed",
        description: "Could not update photo status. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Handle photo deletion
  const handleDeletePhoto = async () => {
    try {
      await deletePhotoAdmin(deletePhotoId);

      // Update local state
      setPhotos((prev) => prev.filter((p) => p.path !== deletePhotoId));

      // Refresh stats
      const newStats = await getContentModerationStats();
      setStats(newStats);

      toast({
        title: "Photo Deleted",
        description: "Photo has been permanently removed.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onDeleteClose();
      setDeletePhotoId(null);
    } catch (error) {
      console.error("Error deleting photo:", error);
      toast({
        title: "Deletion Failed",
        description: "Could not delete photo. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  if (loading && photos.length === 0) {
    return (
      <Box minH="100vh" bg={bgColor} display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text fontSize="lg" color="gray.600">Loading content review data...</Text>
        </VStack>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        <VStack spacing={6} align="stretch">
          {/* Header */}
          <HStack justify="space-between" align="center">
            <VStack align="start" spacing={1}>
              <Heading size="lg">Content Review</Heading>
              <Text color="gray.600" fontSize="sm">
                Moderate photos and manage uploaded content
              </Text>
            </VStack>
            <Button
              leftIcon={<DownloadIcon />}
              variant="outline"
              size="sm"
              onClick={() => {
                toast({
                  title: "Export Starting",
                  description: "Content report will be generated...",
                  status: "info",
                  duration: 3000,
                });
              }}
            >
              Export Report
            </Button>
          </HStack>

          {/* Stats Cards */}
          <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4}>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Photos</StatLabel>
                  <StatNumber color="blue.600">{stats.total}</StatNumber>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Pending Review</StatLabel>
                  <StatNumber color="yellow.600">{stats.pending}</StatNumber>
                  <StatHelpText>Needs attention</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Flagged Content</StatLabel>
                  <StatNumber color="red.600">{stats.flagged}</StatNumber>
                  <StatHelpText>Reported issues</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Approved</StatLabel>
                  <StatNumber color="green.600">{stats.approved}</StatNumber>
                  <StatHelpText>Ready to display</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Rejected</StatLabel>
                  <StatNumber color="gray.600">{stats.rejected}</StatNumber>
                  <StatHelpText>Hidden from view</StatHelpText>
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
                    placeholder="Search photos..."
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
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                  <option value="flagged">Flagged</option>
                </Select>

                <Select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  maxW="200px"
                >
                  <option value="all">All Sources</option>
                  <option value="guest">Guest Uploads</option>
                  <option value="admin">Admin Uploads</option>
                </Select>

                <Spacer />

                <Text fontSize="sm" color="gray.600">
                  {filteredPhotos.length} of {photos.length} photos
                </Text>
              </Flex>
            </CardBody>
          </Card>

          {/* Content Tabs */}
          <Card bg={cardBg}>
            <CardHeader>
              <Tabs index={activeTab} onChange={handleTabChange} variant="enclosed">
                <TabList>
                  <Tab>All Photos ({stats.total})</Tab>
                  <Tab>Pending ({stats.pending})</Tab>
                  <Tab>Flagged ({stats.flagged})</Tab>
                  <Tab>Approved ({stats.approved})</Tab>
                  <Tab>Rejected ({stats.rejected})</Tab>
                </TabList>
              </Tabs>
            </CardHeader>
            <CardBody>
              {loading ? (
                <Center py={8}>
                  <VStack spacing={4}>
                    <Spinner size="lg" color="blue.500" />
                    <Text color="gray.600">Loading photos...</Text>
                  </VStack>
                </Center>
              ) : filteredPhotos.length > 0 ? (
                <Grid templateColumns="repeat(auto-fill, minmax(250px, 1fr))" gap={4}>
                  {filteredPhotos.map((photo) => (
                    <Card key={`${photo.path}-${photo.id}`} variant="outline" size="sm">
                      <CardBody p={3}>
                        <VStack spacing={3} align="stretch">
                          {/* Photo */}
                          <AspectRatio ratio={1}>
                            <Image
                              src={photo.downloadURL || photo.url}
                              alt={photo.caption || "Wedding photo"}
                              objectFit="cover"
                              borderRadius="md"
                              fallback={
                                <Skeleton borderRadius="md">
                                  <Box h="200px" />
                                </Skeleton>
                              }
                              onError={(e) => {
                                e.target.src = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjdGQUZDIi8+CjxwYXRoIGQ9Ik0xMDAgNzBMMTMwIDEwMEg3MEwxMDAgNzBaIiBmaWxsPSIjQ0REOEUxIi8+CjxyZWN0IHg9IjcwIiB5PSIxMDAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI0MCIgZmlsbD0iI0NERDhFMSIvPgo8Y2lyY2xlIGN4PSI4NSIgY3k9Ijg1IiByPSI1IiBmaWxsPSIjQ0REOEUxIi8+Cjx0ZXh0IHg9IjEwMCIgeT0iMTYwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNjg3NjgwIiBmb250LXNpemU9IjEyIj5JbWFnZSBub3QgZm91bmQ8L3RleHQ+Cjwvc3ZnPg==";
                              }}
                            />
                          </AspectRatio>

                          {/* Photo Info */}
                          <VStack spacing={2} align="stretch">
                            <HStack justify="space-between">
                              <Badge
                                colorScheme={getStatusBadge(photo.moderationStatus || "pending")}
                                size="sm"
                              >
                                {photo.moderationStatus || "pending"}
                              </Badge>
                              {photo.flagged && (
                                <Badge colorScheme="red" size="sm">
                                  Flagged
                                </Badge>
                              )}
                            </HStack>

                            <Text fontSize="sm" fontWeight="600" noOfLines={2}>
                              {photo.caption || "No caption"}
                            </Text>

                            <VStack spacing={1} align="start">
                              <HStack fontSize="xs" color="gray.600">
                                <CalendarIcon boxSize={3} />
                                <Text>{formatDate(photo.createdAt)}</Text>
                              </HStack>
                              <HStack fontSize="xs" color="gray.600">
                                <InfoIcon boxSize={3} />
                                <Text>By: {photo.uploadedBy || "Unknown"}</Text>
                              </HStack>
                              {photo.category && (
                                <HStack fontSize="xs" color="gray.600">
                                  <StarIcon boxSize={3} />
                                  <Text>{photo.category}</Text>
                                </HStack>
                              )}
                            </VStack>

                            {/* Action Buttons */}
                            <ButtonGroup size="sm" isAttached width="full">
                              <Button
                                leftIcon={<ViewIcon />}
                                onClick={() => {
                                  setSelectedPhoto(photo);
                                  onOpen();
                                }}
                                flex={1}
                              >
                                Review
                              </Button>
                              <Menu>
                                <MenuButton
                                  as={IconButton}
                                  icon={<ChevronDownIcon />}
                                  aria-label="Photo actions"
                                />
                                <MenuList>
                                  <MenuItem
                                    icon={<CheckIcon />}
                                    color="green.600"
                                    onClick={() =>
                                      handleModeratePhoto(photo.path, "approved")
                                    }
                                  >
                                    Approve
                                  </MenuItem>
                                  <MenuItem
                                    icon={<CloseIcon />}
                                    color="red.600"
                                    onClick={() => {
                                      setSelectedPhoto(photo);
                                      onOpen();
                                    }}
                                  >
                                    Reject
                                  </MenuItem>
                                  <MenuItem
                                    icon={<WarningIcon />}
                                    color="orange.600"
                                    onClick={() => {
                                      setSelectedPhoto(photo);
                                      onOpen();
                                    }}
                                  >
                                    Flag
                                  </MenuItem>
                                  <Divider />
                                  <MenuItem
                                    icon={<DeleteIcon />}
                                    color="red.500"
                                    onClick={() => {
                                      setDeletePhotoId(photo.path);
                                      onDeleteOpen();
                                    }}
                                  >
                                    Delete
                                  </MenuItem>
                                </MenuList>
                              </Menu>
                            </ButtonGroup>
                          </VStack>
                        </VStack>
                      </CardBody>
                    </Card>
                  ))}
                </Grid>
              ) : (
                <Center py={12}>
                  <VStack spacing={4}>
                    <CalendarIcon boxSize={12} color="gray.400" />
                    <VStack spacing={2}>
                      <Text fontSize="lg" fontWeight="600" color="gray.600">
                        No Photos Found
                      </Text>
                      <Text fontSize="sm" color="gray.500" textAlign="center">
                        {searchTerm || statusFilter !== "all" || sourceFilter !== "all"
                          ? "No photos match your current filters"
                          : "No photos have been uploaded yet"}
                      </Text>
                    </VStack>
                  </VStack>
                </Center>
              )}
            </CardBody>
          </Card>
        </VStack>

        {/* Photo Review Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Photo Review</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {selectedPhoto && (
                <VStack spacing={4} align="stretch">
                  {/* Photo Display */}
                  <AspectRatio ratio={16 / 9}>
                    <Image
                      src={selectedPhoto.downloadURL || selectedPhoto.url}
                      alt={selectedPhoto.caption || "Wedding photo"}
                      objectFit="contain"
                      borderRadius="md"
                      border="1px"
                      borderColor="gray.200"
                    />
                  </AspectRatio>

                  {/* Photo Details */}
                  <SimpleGrid columns={2} spacing={4}>
                    <VStack align="start" spacing={2}>
                      <Text fontSize="sm" fontWeight="600">Photo Details</Text>
                      <VStack align="start" spacing={1} fontSize="sm">
                        <Text><strong>Caption:</strong> {selectedPhoto.caption || "No caption"}</Text>
                        <Text><strong>Uploaded by:</strong> {selectedPhoto.uploadedBy || "Unknown"}</Text>
                        <Text><strong>Category:</strong> {selectedPhoto.category || "Uncategorized"}</Text>
                        <Text><strong>Upload Date:</strong> {formatDate(selectedPhoto.createdAt)}</Text>
                      </VStack>
                    </VStack>
                    <VStack align="start" spacing={2}>
                      <Text fontSize="sm" fontWeight="600">Moderation Status</Text>
                      <VStack align="start" spacing={1} fontSize="sm">
                        <HStack>
                          <Text><strong>Status:</strong></Text>
                          <Badge colorScheme={getStatusBadge(selectedPhoto.moderationStatus || "pending")}>
                            {selectedPhoto.moderationStatus || "pending"}
                          </Badge>
                        </HStack>
                        {selectedPhoto.flagged && (
                          <Text color="red.600"><strong>Flagged:</strong> Yes</Text>
                        )}
                        {selectedPhoto.moderatedBy && (
                          <Text><strong>Moderated by:</strong> {selectedPhoto.moderatedBy}</Text>
                        )}
                        {selectedPhoto.moderationReason && (
                          <Text><strong>Reason:</strong> {selectedPhoto.moderationReason}</Text>
                        )}
                      </VStack>
                    </VStack>
                  </SimpleGrid>

                  {/* Moderation Actions */}
                  <Divider />
                  <VStack spacing={3} align="stretch">
                    <Text fontSize="sm" fontWeight="600">Moderation Actions</Text>

                    <FormControl>
                      <FormLabel fontSize="sm">Reason (optional)</FormLabel>
                      <Textarea
                        placeholder="Enter reason for moderation action..."
                        size="sm"
                        rows={2}
                        id="moderation-reason"
                      />
                    </FormControl>

                    <ButtonGroup size="sm" spacing={2}>
                      <Button
                        colorScheme="green"
                        leftIcon={<CheckIcon />}
                        onClick={() => {
                          const reason = document.getElementById("moderation-reason")?.value || "";
                          handleModeratePhoto(selectedPhoto.path, "approved", reason);
                        }}
                      >
                        Approve
                      </Button>
                      <Button
                        colorScheme="red"
                        leftIcon={<CloseIcon />}
                        onClick={() => {
                          const reason = document.getElementById("moderation-reason")?.value || "";
                          handleModeratePhoto(selectedPhoto.path, "rejected", reason);
                        }}
                      >
                        Reject
                      </Button>
                      <Button
                        colorScheme="orange"
                        leftIcon={<WarningIcon />}
                        onClick={() => {
                          const reason = document.getElementById("moderation-reason")?.value || "";
                          handleModeratePhoto(selectedPhoto.path, "flagged", reason);
                        }}
                      >
                        Flag
                      </Button>
                    </ButtonGroup>
                  </VStack>
                </VStack>
              )}
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" onClick={onClose}>
                Close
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
                Delete Photo
              </AlertDialogHeader>
              <AlertDialogBody>
                <VStack align="start" spacing={3}>
                  <Text>Are you sure you want to permanently delete this photo?</Text>
                  <Alert status="warning" size="sm">
                    <AlertIcon />
                    <Text fontSize="sm">
                      This action cannot be undone. The photo will be removed from the wedding album and storage.
                    </Text>
                  </Alert>
                </VStack>
              </AlertDialogBody>
              <AlertDialogFooter>
                <Button onClick={onDeleteClose}>Cancel</Button>
                <Button colorScheme="red" onClick={handleDeletePhoto} ml={3}>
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

export default ContentReview;