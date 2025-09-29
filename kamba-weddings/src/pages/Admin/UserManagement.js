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
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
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
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
  Grid,
} from "@chakra-ui/react";
import {
  SearchIcon,
  AddIcon,
  EditIcon,
  DeleteIcon,
  ViewIcon,
  EmailIcon,
  PhoneIcon,
  ChevronDownIcon,
  CalendarIcon,
  StarIcon,
  TimeIcon,
} from "@chakra-ui/icons";
import {
  getAllUsers,
  getCouplesData,
  getGuestsData,
  getCoupleStats,
  getGuestStats,
  getAllVendors,
  getUserStats,
  getVendorStats,
  updateUserStatus,
  deleteUser,
  getUserWeddings,
} from "../../firebase/adminFirestore";

const UserManagement = () => {
  const toast = useToast();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();

  const [couples, setCouples] = useState([]);
  const [guests, setGuests] = useState([]);
  const [filteredCouples, setFilteredCouples] = useState([]);
  const [filteredGuests, setFilteredGuests] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [coupleStatusFilter, setCoupleStatusFilter] = useState("all");
  const [guestStatusFilter, setGuestStatusFilter] = useState("all");
  const [coupleStats, setCoupleStats] = useState({
    total: 0,
    active: 0,
    thisMonth: 0,
    totalWeddings: 0,
    withPremium: 0,
  });
  const [guestStats, setGuestStats] = useState({
    total: 0,
    active: 0,
    thisMonth: 0,
    totalInteractions: 0,
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load users and vendors data
  useEffect(() => {
    loadUsersData();
  }, []);

  const loadUsersData = async () => {
    try {
      setLoading(true);
      const [couplesData, guestsData, coupleStatsData, guestStatsData] = await Promise.all([
        getCouplesData(),
        getGuestsData(),
        getCoupleStats(),
        getGuestStats(),
      ]);
      setCouples(couplesData);
      setGuests(guestsData);
      setCoupleStats(coupleStatsData);
      setGuestStats(guestStatsData);
    } catch (error) {
      console.error("Error loading users data:", error);
      toast({
        title: "Error",
        description: "Failed to load user data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter couples
  useEffect(() => {
    let filtered = couples;

    if (searchTerm) {
      filtered = filtered.filter(
        (couple) =>
          couple.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          couple.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          couple.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          couple.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          couple.partnerName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (coupleStatusFilter !== "all") {
      filtered = filtered.filter((couple) => {
        if (coupleStatusFilter === "active") {
          return couple.lastLoginAt && new Date() - couple.lastLoginAt < 30 * 24 * 60 * 60 * 1000;
        }
        if (coupleStatusFilter === "inactive") {
          return !couple.lastLoginAt || new Date() - couple.lastLoginAt >= 30 * 24 * 60 * 60 * 1000;
        }
        if (coupleStatusFilter === "premium") {
          return couple.plan === "premium";
        }
        return true;
      });
    }

    setFilteredCouples(filtered);
  }, [couples, searchTerm, coupleStatusFilter]);

  // Filter guests
  useEffect(() => {
    let filtered = guests;

    if (searchTerm) {
      filtered = filtered.filter(
        (guest) =>
          guest.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          guest.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          guest.weddingTitle?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (guestStatusFilter !== "all") {
      filtered = filtered.filter((guest) => {
        if (guestStatusFilter === "active") {
          return guest.lastActivity && new Date() - guest.lastActivity < 7 * 24 * 60 * 60 * 1000;
        }
        if (guestStatusFilter === "flagged") {
          return guest.flagged === true;
        }
        return true;
      });
    }

    setFilteredGuests(filtered);
  }, [guests, searchTerm, guestStatusFilter]);

  const handleUserAction = async (action, userId) => {
    try {
      switch (action) {
        case "suspend":
          await updateUserStatus(userId, "suspended");
          toast({
            title: "User Suspended",
            description: "User account has been suspended",
            status: "warning",
            duration: 3000,
            isClosable: true,
          });
          break;
        case "activate":
          await updateUserStatus(userId, "active");
          toast({
            title: "User Activated",
            description: "User account has been activated",
            status: "success",
            duration: 3000,
            isClosable: true,
          });
          break;
        case "delete":
          await deleteUser(userId);
          toast({
            title: "User Deleted",
            description: "User account has been permanently deleted",
            status: "info",
            duration: 3000,
            isClosable: true,
          });
          break;
        default:
          break;
      }
      loadUsersData();
    } catch (error) {
      toast({
        title: "Error",
        description: `Failed to ${action} user`,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const openUserDetails = async (user) => {
    setSelectedUser({
      ...user,
      weddings: await getUserWeddings(user.id)
    });
    onDetailsOpen();
  };

  const formatLastLogin = (date) => {
    if (!date) return "Never";
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const getUserStatus = (user) => {
    if (!user.lastLoginAt) return { status: "inactive", color: "gray" };
    const daysSinceLogin = (new Date() - user.lastLoginAt) / (1000 * 60 * 60 * 24);
    if (daysSinceLogin <= 7) return { status: "active", color: "green" };
    if (daysSinceLogin <= 30) return { status: "recent", color: "orange" };
    return { status: "inactive", color: "gray" };
  };

  const UserDetailsModal = () => (
    <Modal isOpen={isDetailsOpen} onClose={onDetailsClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <HStack>
            <Avatar
              size="md"
              name={selectedUser?.displayName || selectedUser?.email}
              src={selectedUser?.photoURL}
            />
            <VStack align="start" spacing={0}>
              <Text>{selectedUser?.displayName || `${selectedUser?.firstName} ${selectedUser?.lastName}`}</Text>
              <Text fontSize="sm" color="gray.600">
                {selectedUser?.email}
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {selectedUser && (
            <VStack spacing={4} align="stretch">
              <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                <Box>
                  <Text fontWeight="semibold" mb={2}>Account Information</Text>
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Icon as={CalendarIcon} color="blue.500" />
                      <Text fontSize="sm">
                        Joined: {selectedUser.createdAt?.toLocaleDateString()}
                      </Text>
                    </HStack>
                    <HStack>
                      <Icon as={TimeIcon} color="green.500" />
                      <Text fontSize="sm">
                        Last login: {formatLastLogin(selectedUser.lastLoginAt)}
                      </Text>
                    </HStack>
                    <HStack>
                      <Badge colorScheme={getUserStatus(selectedUser).color}>
                        {getUserStatus(selectedUser).status}
                      </Badge>
                    </HStack>
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="semibold" mb={2}>Wedding Activity</Text>
                  <VStack align="start" spacing={2}>
                    <Text fontSize="sm">
                      Total Weddings: {selectedUser.weddings?.length || 0}
                    </Text>
                    {selectedUser.weddings && selectedUser.weddings.length > 0 && (
                      <VStack align="start" spacing={1}>
                        {selectedUser.weddings.slice(0, 3).map((wedding, index) => (
                          <Text key={index} fontSize="xs" color="gray.600">
                            • {wedding.title || wedding.partnerNames || "Untitled Wedding"}
                          </Text>
                        ))}
                        {selectedUser.weddings.length > 3 && (
                          <Text fontSize="xs" color="gray.500">
                            +{selectedUser.weddings.length - 3} more
                          </Text>
                        )}
                      </VStack>
                    )}
                  </VStack>
                </Box>
              </Grid>

              {selectedUser.phone && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>Contact Information</Text>
                  <HStack>
                    <Icon as={PhoneIcon} color="green.500" />
                    <Text fontSize="sm">{selectedUser.phone}</Text>
                  </HStack>
                </Box>
              )}

              {(selectedUser.bio || selectedUser.about) && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>About</Text>
                  <Text fontSize="sm" color="gray.600">
                    {selectedUser.bio || selectedUser.about}
                  </Text>
                </Box>
              )}
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            <Button
              colorScheme="orange"
              onClick={() => handleUserAction("suspend", selectedUser?.id)}
            >
              Suspend Account
            </Button>
            <Button
              colorScheme="red"
              onClick={() => handleUserAction("delete", selectedUser?.id)}
            >
              Delete Account
            </Button>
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
        <VStack align="start" spacing={1} mb={6}>
          <Heading size="lg">User Management</Heading>
          <Text color="gray.600">
            Manage wedding couples, guests, and vendor accounts
          </Text>
        </VStack>

        <Tabs variant="enclosed" colorScheme="blue">
          <TabList>
            <Tab>Wedding Couples</Tab>
            <Tab>Guest Accounts</Tab>
          </TabList>

          <TabPanels>
            {/* Wedding Couples Tab */}
            <TabPanel px={0}>
              {/* Couple Stats */}
              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Total Couples</StatLabel>
                      <StatNumber color="blue.600">{coupleStats.total}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Active Couples</StatLabel>
                      <StatNumber color="green.600">{coupleStats.active}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>New This Month</StatLabel>
                      <StatNumber color="purple.600">{coupleStats.thisMonth}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Premium Plans</StatLabel>
                      <StatNumber color="orange.600">{coupleStats.withPremium}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
              </SimpleGrid>

              {/* User Filters */}
              <Card bg={cardBg} mb={6}>
                <CardBody>
                  <Grid templateColumns={{ base: "1fr", md: "2fr 1fr" }} gap={4}>
                    <InputGroup>
                      <InputLeftElement>
                        <SearchIcon color="gray.400" />
                      </InputLeftElement>
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </InputGroup>
                    <Select
                      value={coupleStatusFilter}
                      onChange={(e) => setCoupleStatusFilter(e.target.value)}
                    >
                      <option value="all">All Couples</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="premium">Premium Plans</option>
                    </Select>
                  </Grid>
                </CardBody>
              </Card>

              {/* Users Table */}
              <Card bg={cardBg}>
                <CardHeader>
                  <Heading size="md">Wedding Couples ({filteredCouples.length})</Heading>
                </CardHeader>
                <CardBody>
                  <TableContainer>
                    <Table variant="simple">
                      <Thead>
                        <Tr>
                          <Th>Couple</Th>
                          <Th>Contact</Th>
                          <Th>Wedding Date</Th>
                          <Th>Plan</Th>
                          <Th>Progress</Th>
                          <Th>Actions</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {loading ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              Loading couples...
                            </Td>
                          </Tr>
                        ) : filteredCouples.length === 0 ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              <Text color="gray.500">No couples found</Text>
                            </Td>
                          </Tr>
                        ) : (
                          filteredCouples.map((couple) => (
                            <Tr key={couple.id}>
                              <Td>
                                <HStack>
                                  <Avatar
                                    size="sm"
                                    name={couple.displayName || couple.email}
                                    src={couple.photoURL}
                                  />
                                  <VStack align="start" spacing={0}>
                                    <Text fontWeight="semibold" fontSize="sm">
                                      {couple.displayName || `${couple.firstName} ${couple.lastName}` || "No Name"}
                                    </Text>
                                    <Text fontSize="xs" color="gray.600">
                                      {couple.partnerName && `& ${couple.partnerName}`}
                                    </Text>
                                  </VStack>
                                </HStack>
                              </Td>
                              <Td>
                                <VStack align="start" spacing={0}>
                                  <Text fontSize="sm">{couple.email}</Text>
                                  <Text fontSize="xs" color="gray.600">
                                    {couple.phone}
                                  </Text>
                                </VStack>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {couple.weddingDate ? new Date(couple.weddingDate).toLocaleDateString() : "Not set"}
                                </Text>
                              </Td>
                              <Td>
                                <Badge colorScheme={couple.plan === "premium" ? "purple" : "gray"}>
                                  {couple.plan || "basic"}
                                </Badge>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {couple.planningProgress || 0}% complete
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
                                      onClick={() => openUserDetails(couple)}
                                    >
                                      View Profile
                                    </MenuItem>
                                    <MenuItem
                                      icon={<EditIcon />}
                                      onClick={() => handleUserAction("upgrade", couple.id)}
                                    >
                                      Upgrade Plan
                                    </MenuItem>
                                    <MenuItem
                                      icon={<EditIcon />}
                                      onClick={() => handleUserAction("reset_password", couple.id)}
                                    >
                                      Reset Password
                                    </MenuItem>
                                    <MenuItem
                                      icon={<DeleteIcon />}
                                      color="red.500"
                                      onClick={() => handleUserAction("deactivate", couple.id)}
                                    >
                                      Deactivate Account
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
            </TabPanel>

            {/* Guest Accounts Tab */}
            <TabPanel px={0}>
              {/* Guest Stats */}
              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Total Guests</StatLabel>
                      <StatNumber color="blue.600">{guestStats.total}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Active Guests</StatLabel>
                      <StatNumber color="green.600">{guestStats.active}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>New This Month</StatLabel>
                      <StatNumber color="purple.600">{guestStats.thisMonth}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
                <Card bg={cardBg}>
                  <CardBody textAlign="center">
                    <Stat>
                      <StatLabel>Total Interactions</StatLabel>
                      <StatNumber color="orange.600">{guestStats.totalInteractions}</StatNumber>
                    </Stat>
                  </CardBody>
                </Card>
              </SimpleGrid>

              {/* Guest Filters */}
              <Card bg={cardBg} mb={6}>
                <CardBody>
                  <Grid templateColumns={{ base: "1fr", md: "2fr 1fr" }} gap={4}>
                    <InputGroup>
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
                      value={guestStatusFilter}
                      onChange={(e) => setGuestStatusFilter(e.target.value)}
                    >
                      <option value="all">All Guests</option>
                      <option value="active">Recently Active</option>
                      <option value="flagged">Flagged/Reported</option>
                    </Select>
                  </Grid>
                </CardBody>
              </Card>

              {/* Guests Table */}
              <Card bg={cardBg}>
                <CardHeader>
                  <Heading size="md">Guest Accounts ({filteredGuests.length})</Heading>
                </CardHeader>
                <CardBody>
                  <TableContainer>
                    <Table variant="simple">
                      <Thead>
                        <Tr>
                          <Th>Guest</Th>
                          <Th>Wedding</Th>
                          <Th>Last Activity</Th>
                          <Th>Interactions</Th>
                          <Th>Status</Th>
                          <Th>Actions</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {loading ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              Loading guests...
                            </Td>
                          </Tr>
                        ) : filteredGuests.length === 0 ? (
                          <Tr>
                            <Td colSpan={6} textAlign="center" py={8}>
                              <Text color="gray.500">No guests found</Text>
                            </Td>
                          </Tr>
                        ) : (
                          filteredGuests.map((guest) => (
                            <Tr key={guest.id}>
                              <Td>
                                <HStack>
                                  <Avatar
                                    size="sm"
                                    name={guest.name || guest.email}
                                  />
                                  <VStack align="start" spacing={0}>
                                    <Text fontWeight="semibold" fontSize="sm">
                                      {guest.name || "Anonymous Guest"}
                                    </Text>
                                    <Text fontSize="xs" color="gray.600">
                                      {guest.email}
                                    </Text>
                                  </VStack>
                                </HStack>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {guest.weddingTitle || "Unknown Wedding"}
                                </Text>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {guest.lastActivity ? formatLastLogin(guest.lastActivity) : "Never"}
                                </Text>
                              </Td>
                              <Td>
                                <Text fontSize="sm">
                                  {guest.photoUploads || 0} photos, {guest.qrScans || 0} scans
                                </Text>
                              </Td>
                              <Td>
                                <Badge colorScheme={guest.flagged ? "red" : "green"}>
                                  {guest.flagged ? "Flagged" : "Active"}
                                </Badge>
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
                                      onClick={() => openUserDetails(guest)}
                                    >
                                      View Activity
                                    </MenuItem>
                                    {guest.flagged && (
                                      <MenuItem
                                        icon={<EditIcon />}
                                        onClick={() => handleUserAction("unflag", guest.id)}
                                      >
                                        Remove Flag
                                      </MenuItem>
                                    )}
                                    <MenuItem
                                      icon={<DeleteIcon />}
                                      color="red.500"
                                      onClick={() => handleUserAction("remove", guest.id)}
                                    >
                                      Remove Guest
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
            </TabPanel>
          </TabPanels>
        </Tabs>

        {/* User Details Modal */}
        <UserDetailsModal />
      </Container>
    </Box>
  );
};

export default UserManagement;