import { useState, useEffect, useCallback } from "react";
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
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Icon,
  useToast,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  useColorModeValue,
  Grid,
} from "@chakra-ui/react";
import {
  SearchIcon,
  EditIcon,
  DeleteIcon,
  ViewIcon,
  PhoneIcon,
  ChevronDownIcon,
  CalendarIcon,
  TimeIcon,
  LockIcon,
} from "@chakra-ui/icons";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase/config";

const UserManagement = () => {
  const toast = useToast();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();
  const {
    isOpen: isEditOpen,
    onOpen: onEditOpen,
    onClose: onEditClose,
  } = useDisclosure();

  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [userStats, setUserStats] = useState({
    total: 0,
    active: 0,
    suspended: 0,
    thisMonth: 0,
  });

  // Form state for editing user
  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    displayName: "",
    email: "",
    phone: "",
    role: "",
    status: "",
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  const loadUsersData = useCallback(async () => {
    try {
      setLoading(true);
      const usersRef = collection(db, "users");
      const querySnapshot = await getDocs(usersRef);

      const usersData = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        usersData.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate(),
          lastLoginAt: data.lastLoginAt?.toDate(),
          updatedAt: data.updatedAt?.toDate(),
        });
      });

      setUsers(usersData);
      calculateStats(usersData);
    } catch (error) {
      console.error("Error loading users data:", error);
      toast({
        title: "Error",
        description: "Failed to load users data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  }, [db, toast]);

  // Load users data
  useEffect(() => {
    loadUsersData();
  }, [loadUsersData]);

  const calculateStats = (usersData) => {
    const now = new Date();
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    const stats = {
      total: usersData.length,
      active: usersData.filter((u) => u.status === "active").length,
      suspended: usersData.filter((u) => u.status === "suspended").length,
      thisMonth: usersData.filter(
        (u) => u.createdAt && u.createdAt >= thisMonthStart
      ).length,
    };

    setUserStats(stats);
  };

  // Filter users based on search and filters
  useEffect(() => {
    let filtered = users;

    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.displayName?.toLowerCase().includes(searchLower) ||
          user.email?.toLowerCase().includes(searchLower) ||
          user.firstName?.toLowerCase().includes(searchLower) ||
          user.lastName?.toLowerCase().includes(searchLower) ||
          user.phone?.toLowerCase().includes(searchLower)
      );
    }

    // Role filter
    if (roleFilter !== "all") {
      filtered = filtered.filter((user) => user.role === roleFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter((user) => user.status === statusFilter);
    }

    setFilteredUsers(filtered);
  }, [users, searchTerm, roleFilter, statusFilter]);

  const handleUpdateUserStatus = async (userId, newStatus) => {
    try {
      const userRef = doc(db, "users", userId);
      await updateDoc(userRef, {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });

      toast({
        title: "Status Updated",
        description: `User status changed to ${newStatus}`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      loadUsersData();
    } catch (error) {
      console.error("Error updating user status:", error);
      toast({
        title: "Error",
        description: "Failed to update user status",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      return;
    }

    try {
      const userRef = doc(db, "users", userId);
      await deleteDoc(userRef);

      toast({
        title: "User Deleted",
        description: "User account has been permanently deleted",
        status: "info",
        duration: 3000,
        isClosable: true,
      });

      onDetailsClose();
      loadUsersData();
    } catch (error) {
      console.error("Error deleting user:", error);
      toast({
        title: "Error",
        description: "Failed to delete user",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const openUserDetails = (user) => {
    setSelectedUser(user);
    onDetailsOpen();
  };

  const openEditUser = (user) => {
    setSelectedUser(user);
    setEditForm({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      displayName: user.displayName || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "",
      status: user.status || "",
    });
    onEditOpen();
  };

  const handleEditUser = async () => {
    try {
      const userRef = doc(db, "users", selectedUser.id);
      await updateDoc(userRef, {
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        displayName: editForm.displayName,
        email: editForm.email,
        phone: editForm.phone,
        role: editForm.role,
        status: editForm.status,
        updatedAt: serverTimestamp(),
      });

      toast({
        title: "User Updated",
        description: "User information has been updated successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onEditClose();
      loadUsersData();
    } catch (error) {
      console.error("Error updating user:", error);
      toast({
        title: "Error",
        description: "Failed to update user",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const formatDate = (date) => {
    if (!date) return "Never";
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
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

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "superadmin":
        return "red";
      case "admin":
        return "purple";
      case "couple":
        return "blue";
      case "vendor":
        return "orange";
      case "guest":
        return "green";
      default:
        return "gray";
    }
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "suspended":
        return "red";
      case "inactive":
        return "gray";
      default:
        return "gray";
    }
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
            />
            <VStack align="start" spacing={0}>
              <Text>{selectedUser?.displayName}</Text>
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
                  <Text fontWeight="semibold" mb={2} fontSize="sm" color="gray.600">
                    Personal Information
                  </Text>
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Text fontSize="sm" fontWeight="medium" w="100px">
                        First Name:
                      </Text>
                      <Text fontSize="sm">{selectedUser.firstName || "N/A"}</Text>
                    </HStack>
                    <HStack>
                      <Text fontSize="sm" fontWeight="medium" w="100px">
                        Last Name:
                      </Text>
                      <Text fontSize="sm">{selectedUser.lastName || "N/A"}</Text>
                    </HStack>
                    <HStack>
                      <Icon as={PhoneIcon} color="green.500" />
                      <Text fontSize="sm">{selectedUser.phone || "No phone"}</Text>
                    </HStack>
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="semibold" mb={2} fontSize="sm" color="gray.600">
                    Account Information
                  </Text>
                  <VStack align="start" spacing={2}>
                    <HStack>
                      <Text fontSize="sm" fontWeight="medium" w="60px">
                        Role:
                      </Text>
                      <Badge colorScheme={getRoleBadgeColor(selectedUser.role)}>
                        {selectedUser.role || "N/A"}
                      </Badge>
                    </HStack>
                    <HStack>
                      <Text fontSize="sm" fontWeight="medium" w="60px">
                        Status:
                      </Text>
                      <Badge colorScheme={getStatusBadgeColor(selectedUser.status)}>
                        {selectedUser.status || "N/A"}
                      </Badge>
                    </HStack>
                  </VStack>
                </Box>
              </Grid>

              <Box>
                <Text fontWeight="semibold" mb={2} fontSize="sm" color="gray.600">
                  Activity
                </Text>
                <VStack align="start" spacing={2}>
                  <HStack>
                    <Icon as={CalendarIcon} color="blue.500" />
                    <Text fontSize="sm">
                      Created: {formatDate(selectedUser.createdAt)}
                    </Text>
                  </HStack>
                  <HStack>
                    <Icon as={TimeIcon} color="green.500" />
                    <Text fontSize="sm">
                      Last Login: {formatLastLogin(selectedUser.lastLoginAt)}
                    </Text>
                  </HStack>
                  <HStack>
                    <Icon as={CalendarIcon} color="purple.500" />
                    <Text fontSize="sm">
                      Updated: {formatDate(selectedUser.updatedAt)}
                    </Text>
                  </HStack>
                </VStack>
              </Box>
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            <Button
              colorScheme="blue"
              onClick={() => {
                onDetailsClose();
                openEditUser(selectedUser);
              }}
            >
              Edit User
            </Button>
            {selectedUser?.status === "active" ? (
              <Button
                colorScheme="orange"
                onClick={() => {
                  handleUpdateUserStatus(selectedUser?.id, "suspended");
                  onDetailsClose();
                }}
              >
                Suspend Account
              </Button>
            ) : (
              <Button
                colorScheme="green"
                onClick={() => {
                  handleUpdateUserStatus(selectedUser?.id, "active");
                  onDetailsClose();
                }}
              >
                Activate Account
              </Button>
            )}
            <Button
              colorScheme="red"
              onClick={() => handleDeleteUser(selectedUser?.id)}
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

  const EditUserModal = () => (
    <Modal isOpen={isEditOpen} onClose={onEditClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Edit User</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl>
                <FormLabel>First Name</FormLabel>
                <Input
                  value={editForm.firstName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, firstName: e.target.value })
                  }
                />
              </FormControl>
              <FormControl>
                <FormLabel>Last Name</FormLabel>
                <Input
                  value={editForm.lastName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, lastName: e.target.value })
                  }
                />
              </FormControl>
            </Grid>
            <FormControl>
              <FormLabel>Display Name</FormLabel>
              <Input
                value={editForm.displayName}
                onChange={(e) =>
                  setEditForm({ ...editForm, displayName: e.target.value })
                }
              />
            </FormControl>
            <FormControl>
              <FormLabel>Email</FormLabel>
              <Input
                type="email"
                value={editForm.email}
                onChange={(e) =>
                  setEditForm({ ...editForm, email: e.target.value })
                }
              />
            </FormControl>
            <FormControl>
              <FormLabel>Phone</FormLabel>
              <Input
                value={editForm.phone}
                onChange={(e) =>
                  setEditForm({ ...editForm, phone: e.target.value })
                }
              />
            </FormControl>
            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl>
                <FormLabel>Role</FormLabel>
                <Select
                  value={editForm.role}
                  onChange={(e) =>
                    setEditForm({ ...editForm, role: e.target.value })
                  }
                >
                  <option value="guest">Guest</option>
                  <option value="couple">Event Owner</option>
                  <option value="vendor">Vendor</option>
                  <option value="planner">Planner</option>
                  <option value="admin">Admin</option>
                  <option value="superadmin">Super Admin</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel>Status</FormLabel>
                <Select
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm({ ...editForm, status: e.target.value })
                  }
                >
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="inactive">Inactive</option>
                </Select>
              </FormControl>
            </Grid>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            <Button colorScheme="blue" onClick={handleEditUser}>
              Save Changes
            </Button>
            <Button variant="ghost" onClick={onEditClose}>
              Cancel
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
            Manage all user accounts and their roles
          </Text>
        </VStack>

        {/* User Stats */}
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Total Users</StatLabel>
                <StatNumber color="blue.600">{userStats.total}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Active Users</StatLabel>
                <StatNumber color="green.600">{userStats.active}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>Suspended</StatLabel>
                <StatNumber color="red.600">{userStats.suspended}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel>New This Month</StatLabel>
                <StatNumber color="purple.600">{userStats.thisMonth}</StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* User Filters */}
        <Card bg={cardBg} mb={6}>
          <CardBody>
            <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr" }} gap={4}>
              <InputGroup>
                <InputLeftElement>
                  <SearchIcon color="gray.400" />
                </InputLeftElement>
                <Input
                  placeholder="Search users by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
              <Select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
              >
                <option value="all">All Roles</option>
                <option value="superadmin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="couple">Event Owner</option>
                <option value="planner">Planner</option>
                <option value="vendor">Vendor</option>
                <option value="guest">Guest</option>
              </Select>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="inactive">Inactive</option>
              </Select>
            </Grid>
          </CardBody>
        </Card>

        {/* Users Table */}
        <Card bg={cardBg} minH="50vh">
          <CardHeader>
            <Heading size="md">Users ({filteredUsers.length})</Heading>
          </CardHeader>
          <CardBody>
            <TableContainer>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>User</Th>
                    <Th>Contact</Th>
                    <Th>Role</Th>
                    <Th>Status</Th>
                    <Th>Last Login</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {loading ? (
                    <Tr>
                      <Td colSpan={6} textAlign="center" py={8}>
                        Loading users...
                      </Td>
                    </Tr>
                  ) : filteredUsers.length === 0 ? (
                    <Tr>
                      <Td colSpan={6} textAlign="center" py={8}>
                        <Text color="gray.500">No users found</Text>
                      </Td>
                    </Tr>
                  ) : (
                    filteredUsers.map((user) => (
                      <Tr key={user.id}>
                        <Td>
                          <HStack>
                            <Avatar
                              size="sm"
                              name={user.displayName || user.email}
                            />
                            <VStack align="start" spacing={0}>
                              <Text fontWeight="semibold" fontSize="sm">
                                {user.displayName || `${user.firstName} ${user.lastName}` || "No Name"}
                              </Text>
                              <Text fontSize="xs" color="gray.600">
                                {user.email}
                              </Text>
                            </VStack>
                          </HStack>
                        </Td>
                        <Td>
                          <VStack align="start" spacing={0}>
                            <Text fontSize="sm">{user.phone || "No phone"}</Text>
                          </VStack>
                        </Td>
                        <Td>
                          <Badge colorScheme={getRoleBadgeColor(user.role)}>
                            {user.role || "N/A"}
                          </Badge>
                        </Td>
                        <Td>
                          <Badge colorScheme={getStatusBadgeColor(user.status)}>
                            {user.status || "N/A"}
                          </Badge>
                        </Td>
                        <Td>
                          <Text fontSize="sm">
                            {formatLastLogin(user.lastLoginAt)}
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
                                onClick={() => openUserDetails(user)}
                              >
                                View Details
                              </MenuItem>
                              <MenuItem
                                icon={<EditIcon />}
                                onClick={() => openEditUser(user)}
                              >
                                Edit User
                              </MenuItem>
                              {user.status === "active" ? (
                                <MenuItem
                                  icon={<LockIcon />}
                                  onClick={() =>
                                    handleUpdateUserStatus(user.id, "suspended")
                                  }
                                >
                                  Suspend Account
                                </MenuItem>
                              ) : (
                                <MenuItem
                                  icon={<LockIcon />}
                                  onClick={() =>
                                    handleUpdateUserStatus(user.id, "active")
                                  }
                                >
                                  Activate Account
                                </MenuItem>
                              )}
                              <MenuItem
                                icon={<DeleteIcon />}
                                color="red.500"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                Delete Account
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

        {/* Modals */}
        <UserDetailsModal />
        <EditUserModal />
      </Container>
    </Box>
  );
};

export default UserManagement;
