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
  Avatar,
  Tag,
  TagLabel,
  TagCloseButton,
  Textarea,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";
import {
  SearchIcon,
  ViewIcon,
  EditIcon,
  DeleteIcon,
  EmailIcon,
  PhoneIcon,
  CalendarIcon,
  CheckCircleIcon,
  WarningIcon,
  LockIcon,
  UnlockIcon,
  DownloadIcon,
  ChevronDownIcon,
  AddIcon,
} from "@chakra-ui/icons";
import { getAllUsers } from "../../firebase/adminFirestore";
import { updateUserProfile } from "../../firebase/firestore";

const UserManagement = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load all users
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const usersData = await getAllUsers();

        // Enhance user data with calculated fields
        const enhancedUsers = usersData.map(user => ({
          ...user,
          role: user.role || "planner",
          status: getUserStatus(user),
          totalWeddings: user.weddingCount || 0,
          lastActivity: user.lastLoginAt || user.createdAt,
        }));

        setUsers(enhancedUsers);
        setFilteredUsers(enhancedUsers);
      } catch (error) {
        console.error("Error loading users:", error);
        toast({
          title: "Error Loading Users",
          description: "Could not load user data. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, [toast]);

  // Filter users based on search, status, and role
  useEffect(() => {
    let filtered = users;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.businessName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((user) => user.status === statusFilter);
    }

    // Apply role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    setFilteredUsers(filtered);
  }, [searchTerm, statusFilter, roleFilter, users]);

  // Determine user status
  const getUserStatus = (user) => {
    if (user.disabled) return "suspended";
    if (!user.emailVerified) return "unverified";

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const lastActivity = user.lastLoginAt || user.createdAt;
    if (lastActivity && new Date(lastActivity) > thirtyDaysAgo) {
      return "active";
    }

    return "inactive";
  };

  // Get status badge color
  const getStatusBadge = (status) => {
    const colorMap = {
      active: "green",
      inactive: "yellow",
      unverified: "orange",
      suspended: "red",
    };
    return colorMap[status] || "gray";
  };

  // Get role badge color
  const getRoleBadge = (role) => {
    const colorMap = {
      admin: "purple",
      planner: "blue",
      vendor: "teal",
      client: "gray",
    };
    return colorMap[role] || "gray";
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Never";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Handle user update
  const handleUpdateUser = async (userId, updates) => {
    try {
      await updateUserProfile(userId, updates);

      // Update local state
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
      );

      toast({
        title: "User Updated",
        description: "User profile has been updated successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onClose();
    } catch (error) {
      console.error("Error updating user:", error);
      toast({
        title: "Update Failed",
        description: "Could not update user profile. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Handle user suspension toggle
  const handleToggleSuspension = async (userId, currentStatus) => {
    const newDisabledStatus = currentStatus !== "suspended";

    try {
      await updateUserProfile(userId, {
        disabled: newDisabledStatus,
        suspendedAt: newDisabledStatus ? new Date() : null,
        suspendedReason: newDisabledStatus ? "Admin suspension" : null,
      });

      // Update local state
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? {
                ...u,
                disabled: newDisabledStatus,
                status: newDisabledStatus ? "suspended" : getUserStatus({...u, disabled: false})
              }
            : u
        )
      );

      toast({
        title: newDisabledStatus ? "User Suspended" : "User Reinstated",
        description: `User has been ${newDisabledStatus ? "suspended" : "reinstated"} successfully.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error toggling user suspension:", error);
      toast({
        title: "Action Failed",
        description: "Could not update user status. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Calculate stats
  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === "active").length,
    inactive: users.filter((u) => u.status === "inactive").length,
    suspended: users.filter((u) => u.status === "suspended").length,
    planners: users.filter((u) => u.role === "planner").length,
    admins: users.filter((u) => u.role === "admin").length,
  };

  if (loading) {
    return (
      <Box minH="100vh" bg={bgColor} display="flex" alignItems="center" justifyContent="center">
        <VStack spacing={4}>
          <Progress isIndeterminate colorScheme="blue" size="lg" w="300px" />
          <Text fontSize="lg" color="gray.600">Loading user data...</Text>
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
              <Heading size="lg">User Management</Heading>
              <Text color="gray.600" fontSize="sm">
                Manage wedding planners, vendors, and clients
              </Text>
            </VStack>
            <HStack spacing={3}>
              <Button
                leftIcon={<DownloadIcon />}
                variant="outline"
                size="sm"
                onClick={() => {
                  const csvContent = "data:text/csv;charset=utf-8," +
                    "User ID,Name,Email,Role,Status,Weddings,Last Active,Created\n" +
                    users.map(u =>
                      `${u.id},${u.displayName || ''},${u.email || ''},${u.role},${u.status},${u.totalWeddings},${formatDate(u.lastActivity)},${formatDate(u.createdAt)}`
                    ).join("\n");

                  const encodedUri = encodeURI(csvContent);
                  const link = document.createElement("a");
                  link.setAttribute("href", encodedUri);
                  link.setAttribute("download", `users-export-${new Date().toISOString().slice(0, 10)}.csv`);
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
              >
                Export Users
              </Button>
              <Button
                leftIcon={<AddIcon />}
                colorScheme="blue"
                size="sm"
                onClick={() => {
                  // In a real app, this would open a create user modal
                  toast({
                    title: "Feature Coming Soon",
                    description: "User creation will be available in the next update.",
                    status: "info",
                    duration: 3000,
                  });
                }}
              >
                Add User
              </Button>
            </HStack>
          </HStack>

          {/* Stats Cards */}
          <SimpleGrid columns={{ base: 2, md: 6 }} spacing={4}>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Users</StatLabel>
                  <StatNumber color="blue.600">{stats.total}</StatNumber>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Active</StatLabel>
                  <StatNumber color="green.600">{stats.active}</StatNumber>
                  <StatHelpText>Last 30 days</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Inactive</StatLabel>
                  <StatNumber color="yellow.600">{stats.inactive}</StatNumber>
                  <StatHelpText>Dormant users</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Suspended</StatLabel>
                  <StatNumber color="red.600">{stats.suspended}</StatNumber>
                  <StatHelpText>Admin action</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Planners</StatLabel>
                  <StatNumber color="purple.600">{stats.planners}</StatNumber>
                  <StatHelpText>Wedding pros</StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Admins</StatLabel>
                  <StatNumber color="orange.600">{stats.admins}</StatNumber>
                  <StatHelpText>System access</StatHelpText>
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
                    placeholder="Search users..."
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
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="unverified">Unverified</option>
                  <option value="suspended">Suspended</option>
                </Select>

                <Select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  maxW="200px"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admins</option>
                  <option value="planner">Planners</option>
                  <option value="vendor">Vendors</option>
                  <option value="client">Clients</option>
                </Select>

                <Spacer />

                <Text fontSize="sm" color="gray.600">
                  {filteredUsers.length} of {users.length} users
                </Text>
              </Flex>
            </CardBody>
          </Card>

          {/* Users Table */}
          <Card bg={cardBg}>
            <CardHeader>
              <Heading size="md">All Users</Heading>
            </CardHeader>
            <CardBody>
              <TableContainer>
                <Table variant="simple" size="sm">
                  <Thead>
                    <Tr>
                      <Th>User</Th>
                      <Th>Role</Th>
                      <Th>Status</Th>
                      <Th>Weddings</Th>
                      <Th>Last Active</Th>
                      <Th>Joined</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {filteredUsers.length > 0 ? (
                      filteredUsers.map((user) => (
                        <Tr key={user.id}>
                          <Td>
                            <HStack spacing={3}>
                              <Avatar
                                size="sm"
                                name={user.displayName || user.email}
                                src={user.photoURL}
                              />
                              <VStack align="start" spacing={0}>
                                <Text fontWeight="600" fontSize="sm">
                                  {user.displayName || "Unnamed User"}
                                </Text>
                                <HStack spacing={1}>
                                  <EmailIcon boxSize={3} color="gray.400" />
                                  <Text fontSize="xs" color="gray.500">
                                    {user.email}
                                  </Text>
                                </HStack>
                                {user.businessName && (
                                  <Text fontSize="xs" color="gray.600">
                                    {user.businessName}
                                  </Text>
                                )}
                              </VStack>
                            </HStack>
                          </Td>
                          <Td>
                            <Badge
                              colorScheme={getRoleBadge(user.role)}
                              size="sm"
                              textTransform="capitalize"
                            >
                              {user.role}
                            </Badge>
                          </Td>
                          <Td>
                            <HStack spacing={2}>
                              <Badge
                                colorScheme={getStatusBadge(user.status)}
                                size="sm"
                                textTransform="capitalize"
                              >
                                {user.status}
                              </Badge>
                              {!user.emailVerified && (
                                <Tooltip label="Email not verified">
                                  <WarningIcon color="orange.500" boxSize={3} />
                                </Tooltip>
                              )}
                            </HStack>
                          </Td>
                          <Td>
                            <Text fontSize="sm" fontWeight="600">
                              {user.totalWeddings || 0}
                            </Text>
                          </Td>
                          <Td>
                            <Text fontSize="sm" color="gray.600">
                              {formatDate(user.lastActivity)}
                            </Text>
                          </Td>
                          <Td>
                            <Text fontSize="sm" color="gray.600">
                              {formatDate(user.createdAt)}
                            </Text>
                          </Td>
                          <Td>
                            <Menu>
                              <MenuButton
                                as={IconButton}
                                icon={<ChevronDownIcon />}
                                variant="ghost"
                                size="sm"
                                aria-label="User actions"
                              />
                              <MenuList>
                                <MenuItem
                                  icon={<ViewIcon />}
                                  onClick={() => {
                                    setSelectedUser(user);
                                    onOpen();
                                  }}
                                >
                                  View Details
                                </MenuItem>
                                <MenuItem
                                  icon={<EditIcon />}
                                  onClick={() => {
                                    setSelectedUser(user);
                                    onOpen();
                                  }}
                                >
                                  Edit Profile
                                </MenuItem>
                                <Divider />
                                <MenuItem
                                  icon={user.status === "suspended" ? <UnlockIcon /> : <LockIcon />}
                                  color={user.status === "suspended" ? "green.500" : "orange.500"}
                                  onClick={() => handleToggleSuspension(user.id, user.status)}
                                >
                                  {user.status === "suspended" ? "Reinstate User" : "Suspend User"}
                                </MenuItem>
                                <MenuItem
                                  icon={<DeleteIcon />}
                                  color="red.500"
                                  onClick={() => {
                                    setDeleteUserId(user.id);
                                    onDeleteOpen();
                                  }}
                                >
                                  Delete User
                                </MenuItem>
                              </MenuList>
                            </Menu>
                          </Td>
                        </Tr>
                      ))
                    ) : (
                      <Tr>
                        <Td colSpan={7} textAlign="center" py={8}>
                          <VStack spacing={2}>
                            <CalendarIcon boxSize={8} color="gray.400" />
                            <Text color="gray.500">
                              {searchTerm || statusFilter !== "all" || roleFilter !== "all"
                                ? "No users match your filters"
                                : "No users found"}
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

        {/* User Details/Edit Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="lg">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>User Profile</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              {selectedUser && (
                <VStack spacing={4} align="stretch">
                  <HStack spacing={4}>
                    <Avatar
                      size="lg"
                      name={selectedUser.displayName || selectedUser.email}
                      src={selectedUser.photoURL}
                    />
                    <VStack align="start" spacing={1}>
                      <Text fontSize="lg" fontWeight="600">
                        {selectedUser.displayName || "Unnamed User"}
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        {selectedUser.email}
                      </Text>
                      <HStack spacing={2}>
                        <Badge colorScheme={getRoleBadge(selectedUser.role)}>
                          {selectedUser.role}
                        </Badge>
                        <Badge colorScheme={getStatusBadge(selectedUser.status)}>
                          {selectedUser.status}
                        </Badge>
                      </HStack>
                    </VStack>
                  </HStack>

                  <Divider />

                  <FormControl>
                    <FormLabel fontWeight="600">Display Name</FormLabel>
                    <Input
                      value={selectedUser.displayName || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          displayName: e.target.value,
                        })
                      }
                      placeholder="User's display name"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600">Business Name</FormLabel>
                    <Input
                      value={selectedUser.businessName || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          businessName: e.target.value,
                        })
                      }
                      placeholder="Business or company name"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600">Role</FormLabel>
                    <Select
                      value={selectedUser.role}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          role: e.target.value,
                        })
                      }
                    >
                      <option value="client">Client</option>
                      <option value="planner">Wedding Planner</option>
                      <option value="vendor">Vendor</option>
                      <option value="admin">Administrator</option>
                    </Select>
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600">Phone Number</FormLabel>
                    <Input
                      value={selectedUser.phoneNumber || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          phoneNumber: e.target.value,
                        })
                      }
                      placeholder="Contact phone number"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="600">Bio/Notes</FormLabel>
                    <Textarea
                      value={selectedUser.bio || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          bio: e.target.value,
                        })
                      }
                      placeholder="User bio or admin notes..."
                      size="sm"
                      rows={3}
                    />
                  </FormControl>

                  <Divider />

                  <SimpleGrid columns={2} spacing={4}>
                    <FormControl>
                      <FormLabel fontSize="sm">Account Created</FormLabel>
                      <Text fontSize="sm" color="gray.600">
                        {formatDate(selectedUser.createdAt)}
                      </Text>
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="sm">Last Active</FormLabel>
                      <Text fontSize="sm" color="gray.600">
                        {formatDate(selectedUser.lastActivity)}
                      </Text>
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="sm">Total Weddings</FormLabel>
                      <Text fontSize="sm" fontWeight="600" color="blue.600">
                        {selectedUser.totalWeddings || 0}
                      </Text>
                    </FormControl>
                    <FormControl>
                      <FormLabel fontSize="sm">Email Verified</FormLabel>
                      <Badge colorScheme={selectedUser.emailVerified ? "green" : "red"}>
                        {selectedUser.emailVerified ? "Verified" : "Unverified"}
                      </Badge>
                    </FormControl>
                  </SimpleGrid>
                </VStack>
              )}
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="blue"
                onClick={() => handleUpdateUser(selectedUser.id, selectedUser)}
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
                Delete User Account
              </AlertDialogHeader>
              <AlertDialogBody>
                <VStack align="start" spacing={3}>
                  <Text>Are you sure you want to delete this user account?</Text>
                  <Box p={3} bg="red.50" borderRadius="md" w="full">
                    <HStack>
                      <WarningIcon color="red.500" />
                      <Text fontSize="sm" color="red.700">
                        This action cannot be undone. The user will lose access to all their weddings and data.
                      </Text>
                    </HStack>
                  </Box>
                </VStack>
              </AlertDialogBody>
              <AlertDialogFooter>
                <Button onClick={onDeleteClose}>Cancel</Button>
                <Button
                  colorScheme="red"
                  onClick={() => {
                    toast({
                      title: "Feature Coming Soon",
                      description: "User deletion will be available in the next update.",
                      status: "info",
                      duration: 3000,
                    });
                    onDeleteClose();
                  }}
                  ml={3}
                >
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

export default UserManagement;