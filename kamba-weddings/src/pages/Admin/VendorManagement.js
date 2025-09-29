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
  Textarea,
  Switch,
  Grid,
  GridItem,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Image,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
  useToast,
  Alert,
  AlertIcon,
  SimpleGrid,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  SearchIcon,
  AddIcon,
  EditIcon,
  DeleteIcon,
  CheckIcon,
  CloseIcon,
  StarIcon,
  ViewIcon,
  EmailIcon,
  PhoneIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";
import {
  getAllVendors,
  approveVendor,
  rejectVendor,
  updateVendorStatus,
  getVendorStats,
  getVendorBookings,
  createVendor,
  updateVendor,
  deleteVendor,
} from "../../firebase/adminFirestore";

const VendorManagement = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();

  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editingVendor, setEditingVendor] = useState(null);
  const [vendorStats, setVendorStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    suspended: 0,
    rejected: 0,
    revenue: 0,
    monthlyBookings: 0,
    avgRating: 0,
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load vendors and stats
  useEffect(() => {
    loadVendorsData();
  }, []);

  const loadVendorsData = async () => {
    try {
      setLoading(true);
      const [vendorsData, statsData] = await Promise.all([
        getAllVendors(),
        getVendorStats(),
      ]);
      setVendors(vendorsData);

      // Calculate additional stats from vendors data
      const suspended = vendorsData.filter(
        (v) => v.status === "suspended"
      ).length;
      const rejected = vendorsData.filter(
        (v) => v.status === "rejected"
      ).length;
      const monthlyBookings = vendorsData.reduce(
        (sum, v) => sum + (v.monthlyBookings || 0),
        0
      );
      const avgRating =
        vendorsData.length > 0
          ? vendorsData.reduce((sum, v) => sum + (v.rating || 0), 0) /
            vendorsData.length
          : 0;

      setVendorStats({
        ...statsData,
        suspended,
        rejected,
        monthlyBookings,
        avgRating,
      });
    } catch (error) {
      console.error("Error loading vendors:", error);
      toast({
        title: "Error",
        description: "Failed to load vendor data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter vendors based on search and filters
  useEffect(() => {
    let filtered = vendors;

    if (searchTerm) {
      filtered = filtered.filter(
        (vendor) =>
          vendor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vendor.businessName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          vendor.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vendor.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((vendor) => vendor.status === statusFilter);
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (vendor) => vendor.category === categoryFilter
      );
    }

    setFilteredVendors(filtered);
  }, [vendors, searchTerm, statusFilter, categoryFilter]);

  const handleApproveVendor = async (vendorId) => {
    try {
      await approveVendor(vendorId);
      toast({
        title: "Vendor Approved",
        description: "Vendor has been approved and can now accept bookings",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve vendor",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleRejectVendor = async (vendorId) => {
    try {
      await rejectVendor(vendorId);
      toast({
        title: "Vendor Rejected",
        description: "Vendor application has been rejected",
        status: "info",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject vendor",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleToggleStatus = async (vendorId, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "suspended" : "active";
      await updateVendorStatus(vendorId, newStatus);
      toast({
        title: "Status Updated",
        description: `Vendor ${newStatus}`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update vendor status",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "pending":
        return "yellow";
      case "suspended":
        return "red";
      case "rejected":
        return "gray";
      default:
        return "gray";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "photography":
        return "📸";
      case "catering":
        return "🍽️";
      case "decoration":
        return "🎨";
      case "music":
        return "🎵";
      case "venue":
        return "🏛️";
      case "bridal":
        return "👰";
      case "makeup":
        return "💄";
      case "flowers":
        return "💐";
      default:
        return "🎉";
    }
  };

  const openVendorDetails = async (vendor) => {
    setSelectedVendor(vendor);
    onDetailsOpen();
  };

  const VendorFormModal = () => {
    const [formData, setFormData] = useState({
      name: "",
      businessName: "",
      email: "",
      phone: "",
      category: "",
      description: "",
      services: [],
      website: "",
      address: "",
      pricing: "",
      status: "pending",
    });
    const [formLoading, setFormLoading] = useState(false);

    useEffect(() => {
      if (editingVendor) {
        setFormData({
          name: editingVendor.name || "",
          businessName: editingVendor.businessName || "",
          email: editingVendor.email || "",
          phone: editingVendor.phone || "",
          category: editingVendor.category || "",
          description: editingVendor.description || "",
          services: editingVendor.services || [],
          website: editingVendor.website || "",
          address: editingVendor.address || "",
          pricing: editingVendor.pricing || "",
          status: editingVendor.status || "pending",
        });
      } else {
        setFormData({
          name: "",
          businessName: "",
          email: "",
          phone: "",
          category: "",
          description: "",
          services: [],
          website: "",
          address: "",
          pricing: "",
          status: "pending",
        });
      }
    }, [editingVendor, isOpen]);

    const handleSubmit = async () => {
      setFormLoading(true);
      try {
        if (editingVendor) {
          await updateVendor(editingVendor.id, formData);
          toast({
            title: "Vendor Updated",
            description: "Vendor information has been updated successfully",
            status: "success",
            duration: 3000,
            isClosable: true,
          });
        } else {
          await createVendor(formData);
          toast({
            title: "Vendor Created",
            description: "New vendor has been created successfully",
            status: "success",
            duration: 3000,
            isClosable: true,
          });
        }
        loadVendorsData();
        onClose();
        setEditingVendor(null);
      } catch (error) {
        toast({
          title: "Error",
          description: editingVendor
            ? "Failed to update vendor"
            : "Failed to create vendor",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      } finally {
        setFormLoading(false);
      }
    };

    const handleServiceAdd = (service) => {
      if (service.trim() && !formData.services.includes(service.trim())) {
        setFormData({
          ...formData,
          services: [...formData.services, service.trim()],
        });
      }
    };

    const handleServiceRemove = (index) => {
      setFormData({
        ...formData,
        services: formData.services.filter((_, i) => i !== index),
      });
    };

    return (
      <Modal
        isOpen={isOpen}
        onClose={() => {
          onClose();
          setEditingVendor(null);
        }}
        size="2xl"
      >
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {editingVendor ? "Edit Vendor" : "Add New Vendor"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                <FormControl isRequired>
                  <FormLabel>Contact Name</FormLabel>
                  <Input
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Primary contact name"
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Business Name</FormLabel>
                  <Input
                    value={formData.businessName}
                    onChange={(e) =>
                      setFormData({ ...formData, businessName: e.target.value })
                    }
                    placeholder="Business or company name"
                  />
                </FormControl>
              </Grid>

              <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                <FormControl isRequired>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="vendor@example.com"
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel>Phone</FormLabel>
                  <Input
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+260 XXX XXX XXX"
                  />
                </FormControl>
              </Grid>

              <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                <FormControl isRequired>
                  <FormLabel>Category</FormLabel>
                  <Select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    placeholder="Select category"
                  >
                    <option value="photography">Photography</option>
                    <option value="catering">Catering</option>
                    <option value="decoration">Decoration</option>
                    <option value="music">Music & Entertainment</option>
                    <option value="venue">Venue</option>
                    <option value="bridal">Bridal Services</option>
                    <option value="makeup">Makeup & Beauty</option>
                    <option value="flowers">Flowers & Floristry</option>
                    <option value="transport">Transportation</option>
                    <option value="other">Other</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Status</FormLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="active">Active</option>
                    <option value="suspended">Suspended</option>
                    <option value="rejected">Rejected</option>
                  </Select>
                </FormControl>
              </Grid>

              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Brief description of services offered"
                  rows={3}
                />
              </FormControl>

              <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                <FormControl>
                  <FormLabel>Website</FormLabel>
                  <Input
                    value={formData.website}
                    onChange={(e) =>
                      setFormData({ ...formData, website: e.target.value })
                    }
                    placeholder="https://vendor-website.com"
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>Pricing Range</FormLabel>
                  <Input
                    value={formData.pricing}
                    onChange={(e) =>
                      setFormData({ ...formData, pricing: e.target.value })
                    }
                    placeholder="e.g., ZMW 5,000 - 15,000"
                  />
                </FormControl>
              </Grid>

              <FormControl>
                <FormLabel>Address</FormLabel>
                <Input
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Business address"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Services Offered</FormLabel>
                <HStack mb={2}>
                  <Input
                    placeholder="Add a service and press Enter"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleServiceAdd(e.target.value);
                        e.target.value = "";
                      }
                    }}
                  />
                </HStack>
                <SimpleGrid columns={2} spacing={2}>
                  {formData.services.map((service, index) => (
                    <Badge
                      key={index}
                      variant="solid"
                      colorScheme="blue"
                      display="flex"
                      alignItems="center"
                      justifyContent="space-between"
                      p={2}
                    >
                      <Text>{service}</Text>
                      <Button
                        size="xs"
                        variant="ghost"
                        color="white"
                        onClick={() => handleServiceRemove(index)}
                      >
                        ×
                      </Button>
                    </Badge>
                  ))}
                </SimpleGrid>
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button
                colorScheme="blue"
                onClick={handleSubmit}
                isLoading={formLoading}
                loadingText={editingVendor ? "Updating..." : "Creating..."}
              >
                {editingVendor ? "Update Vendor" : "Create Vendor"}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  onClose();
                  setEditingVendor(null);
                }}
              >
                Cancel
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    );
  };

  const VendorDetailsModal = () => (
    <Modal isOpen={isDetailsOpen} onClose={onDetailsClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <HStack>
            <Text>{getCategoryIcon(selectedVendor?.category)}</Text>
            <VStack align="start" spacing={0}>
              <Text>
                {selectedVendor?.businessName || selectedVendor?.name}
              </Text>
              <Text fontSize="sm" color="gray.600">
                {selectedVendor?.category} vendor
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {selectedVendor && (
            <VStack spacing={4} align="stretch">
              <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Contact Information
                  </Text>
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Icon as={EmailIcon} color="blue.500" />
                      <Text fontSize="sm">{selectedVendor.email}</Text>
                    </HStack>
                    <HStack>
                      <Icon as={PhoneIcon} color="green.500" />
                      <Text fontSize="sm">{selectedVendor.phone}</Text>
                    </HStack>
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Business Details
                  </Text>
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Badge
                        colorScheme={getStatusColor(selectedVendor.status)}
                      >
                        {selectedVendor.status}
                      </Badge>
                    </HStack>
                    <Text fontSize="sm">
                      Member since:{" "}
                      {selectedVendor.createdAt?.toLocaleDateString()}
                    </Text>
                  </VStack>
                </Box>
              </Grid>

              {selectedVendor.description && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Description
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {selectedVendor.description}
                  </Text>
                </Box>
              )}

              {selectedVendor.services &&
                selectedVendor.services.length > 0 && (
                  <Box>
                    <Text fontWeight="semibold" mb={2}>
                      Services Offered
                    </Text>
                    <SimpleGrid columns={2} spacing={2}>
                      {selectedVendor.services.map((service, index) => (
                        <Badge key={index} variant="outline">
                          {service}
                        </Badge>
                      ))}
                    </SimpleGrid>
                  </Box>
                )}

              {selectedVendor.portfolio &&
                selectedVendor.portfolio.length > 0 && (
                  <Box>
                    <Text fontWeight="semibold" mb={2}>
                      Portfolio
                    </Text>
                    <SimpleGrid columns={3} spacing={2}>
                      {selectedVendor.portfolio
                        .slice(0, 6)
                        .map((image, index) => (
                          <Image
                            key={index}
                            src={image}
                            alt={`Portfolio ${index + 1}`}
                            borderRadius="md"
                            h="80px"
                            objectFit="cover"
                          />
                        ))}
                    </SimpleGrid>
                  </Box>
                )}

              {/* Vendor Performance Metrics */}
              <Box>
                <Text fontWeight="semibold" mb={2}>
                  Performance Metrics
                </Text>
                <SimpleGrid columns={2} spacing={4}>
                  <Box p={3} bg="blue.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="blue.600">
                      {selectedVendor.totalBookings || 0}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Total Bookings
                    </Text>
                  </Box>
                  <Box p={3} bg="green.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="green.600">
                      {selectedVendor.rating || 0}⭐
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Average Rating
                    </Text>
                  </Box>
                  <Box p={3} bg="purple.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="purple.600">
                      ZMW {selectedVendor.totalRevenue?.toLocaleString() || 0}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Total Revenue
                    </Text>
                  </Box>
                  <Box p={3} bg="orange.50" borderRadius="md">
                    <Text fontSize="lg" fontWeight="bold" color="orange.600">
                      {selectedVendor.responseTime || "N/A"}
                    </Text>
                    <Text fontSize="sm" color="gray.600">
                      Avg Response Time
                    </Text>
                  </Box>
                </SimpleGrid>
              </Box>
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            {selectedVendor?.status === "pending" && (
              <>
                <Button
                  colorScheme="green"
                  leftIcon={<CheckIcon />}
                  onClick={() => handleApproveVendor(selectedVendor.id)}
                >
                  Approve
                </Button>
                <Button
                  colorScheme="red"
                  leftIcon={<CloseIcon />}
                  onClick={() => handleRejectVendor(selectedVendor.id)}
                >
                  Reject
                </Button>
              </>
            )}
            {selectedVendor?.status === "active" && (
              <Button
                colorScheme="orange"
                onClick={() => handleToggleStatus(selectedVendor.id, "active")}
              >
                Suspend
              </Button>
            )}
            {selectedVendor?.status === "suspended" && (
              <Button
                colorScheme="green"
                onClick={() =>
                  handleToggleStatus(selectedVendor.id, "suspended")
                }
              >
                Activate
              </Button>
            )}
            <Button variant="ghost" onClick={onDetailsClose}>
              Close
            </Button>
          </HStack>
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
            <Heading size="lg">Vendor Management</Heading>
            <Text color="gray.600">
              Manage service providers and vendor applications
            </Text>
          </VStack>
          <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={onOpen}>
            Add Vendor
          </Button>
        </HStack>

        {/* Stats Cards */}
        <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4} mb={6}>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Total Vendors</StatLabel>
                <StatNumber color="blue.600">{vendorStats.total}</StatNumber>
                <StatHelpText>{vendorStats.suspended} suspended</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Active Vendors</StatLabel>
                <StatNumber color="green.600">{vendorStats.active}</StatNumber>
                <StatHelpText>Taking bookings</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Pending Approval</StatLabel>
                <StatNumber color="orange.600">
                  {vendorStats.pending}
                </StatNumber>
                <StatHelpText>Awaiting review</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Monthly Bookings</StatLabel>
                <StatNumber color="purple.600">
                  {vendorStats.monthlyBookings}
                </StatNumber>
                <StatHelpText>Active contracts</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Avg Rating</StatLabel>
                <StatNumber color="gold">
                  {vendorStats.avgRating?.toFixed(1) || "0.0"} ⭐
                </StatNumber>
                <StatHelpText>Vendor satisfaction</StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Filters */}
        <Card bg={cardBg} mb={6}>
          <CardBody>
            <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr" }} gap={4}>
              <InputGroup>
                <InputLeftElement>
                  <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search vendors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="rejected">Rejected</option>
              </Select>
              <Select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="all">All Categories</option>
                <option value="photography">Photography</option>
                <option value="catering">Catering</option>
                <option value="decoration">Decoration</option>
                <option value="music">Music</option>
                <option value="venue">Venue</option>
                <option value="bridal">Bridal</option>
                <option value="makeup">Makeup</option>
                <option value="flowers">Flowers</option>
              </Select>
            </Grid>
          </CardBody>
        </Card>

        {/* Pending Approvals Alert */}
        {vendorStats.pending > 0 && (
          <Alert status="warning" mb={6} borderRadius="lg">
            <AlertIcon />
            <Text>
              You have {vendorStats.pending} vendor applications awaiting
              approval
            </Text>
          </Alert>
        )}

        {/* Vendors Table */}
        <Card bg={cardBg}>
          <CardHeader>
            <HStack justify="space-between">
              <Heading size="md">Vendors ({filteredVendors.length})</Heading>
            </HStack>
          </CardHeader>
          <CardBody>
            <TableContainer minH={"50vh"}>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>Vendor</Th>
                    <Th>Category</Th>
                    <Th>Contact</Th>
                    <Th>Status</Th>
                    <Th>Joined</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {loading ? (
                    <Tr>
                      <Td colSpan={6} textAlign="center" py={8}>
                        Loading vendors...
                      </Td>
                    </Tr>
                  ) : filteredVendors.length === 0 ? (
                    <Tr>
                      <Td colSpan={6} textAlign="center" py={8}>
                        <Text color="gray.500">No vendors found</Text>
                      </Td>
                    </Tr>
                  ) : (
                    filteredVendors.map((vendor) => (
                      <Tr key={vendor.id}>
                        <Td>
                          <HStack>
                            <Avatar
                              size="sm"
                              name={vendor.businessName || vendor.name}
                              src={vendor.avatar}
                            />
                            <VStack align="start" spacing={0}>
                              <Text fontWeight="semibold" fontSize="sm">
                                {vendor.businessName || vendor.name}
                              </Text>
                              <Text fontSize="xs" color="gray.600">
                                {vendor.name !== vendor.businessName &&
                                  vendor.name}
                              </Text>
                            </VStack>
                          </HStack>
                        </Td>
                        <Td>
                          <HStack>
                            <Text>{getCategoryIcon(vendor.category)}</Text>
                            <Text fontSize="sm">{vendor.category}</Text>
                          </HStack>
                        </Td>
                        <Td>
                          <VStack align="start" spacing={0}>
                            <Text fontSize="sm">{vendor.email}</Text>
                            <Text fontSize="xs" color="gray.600">
                              {vendor.phone}
                            </Text>
                          </VStack>
                        </Td>
                        <Td>
                          <Badge colorScheme={getStatusColor(vendor.status)}>
                            {vendor.status}
                          </Badge>
                        </Td>
                        <Td>
                          <Text fontSize="sm">
                            {vendor.createdAt?.toLocaleDateString()}
                          </Text>
                        </Td>
                        <Td>
                          <Menu>
                            <MenuButton
                              as={Button}
                              size="sm"
                              variant="ghost"
                              rightIcon={<ChevronDownIcon />}
                            >
                              Actions
                            </MenuButton>
                            <MenuList>
                              <MenuItem
                                icon={<ViewIcon />}
                                onClick={() => openVendorDetails(vendor)}
                              >
                                View Details
                              </MenuItem>
                              {vendor.status === "pending" && (
                                <>
                                  <MenuItem
                                    icon={<CheckIcon />}
                                    onClick={() =>
                                      handleApproveVendor(vendor.id)
                                    }
                                  >
                                    Approve
                                  </MenuItem>
                                  <MenuItem
                                    icon={<CloseIcon />}
                                    onClick={() =>
                                      handleRejectVendor(vendor.id)
                                    }
                                  >
                                    Reject
                                  </MenuItem>
                                </>
                              )}
                              {vendor.status === "active" && (
                                <MenuItem
                                  icon={<CloseIcon />}
                                  color="orange.500"
                                  onClick={() =>
                                    handleToggleStatus(vendor.id, "active")
                                  }
                                >
                                  Suspend
                                </MenuItem>
                              )}
                              {vendor.status === "suspended" && (
                                <MenuItem
                                  icon={<CheckIcon />}
                                  color="green.500"
                                  onClick={() =>
                                    handleToggleStatus(vendor.id, "suspended")
                                  }
                                >
                                  Reactivate
                                </MenuItem>
                              )}
                              <MenuItem
                                icon={<EditIcon />}
                                onClick={() => {
                                  setEditingVendor(vendor);
                                  onOpen();
                                }}
                              >
                                Edit Details
                              </MenuItem>
                              <MenuItem
                                icon={<StarIcon />}
                                onClick={() => {
                                  // Navigate to vendor bookings/analytics
                                  toast({
                                    title: "Feature Coming Soon",
                                    description: "Vendor analytics dashboard",
                                    status: "info",
                                    duration: 2000,
                                    isClosable: true,
                                  });
                                }}
                              >
                                View Analytics
                              </MenuItem>
                            </MenuList>
                          </Menu>
                        </Td>
                      </Tr>
                    ))
                  )}
                </Tbody>
              </Table>
            </TableContainer>
          </CardBody>
        </Card>

        {/* Vendor Form Modal */}
        <VendorFormModal />

        {/* Vendor Details Modal */}
        <VendorDetailsModal />
      </Container>
    </Box>
  );
};

export default VendorManagement;
