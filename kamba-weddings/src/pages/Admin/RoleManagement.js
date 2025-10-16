import React, { useState, useEffect } from "react";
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
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  useColorModeValue,
  Icon,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Divider,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Select,
  useToast,
  Spinner,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Checkbox,
  Stack,
  Input,
  Textarea,
} from "@chakra-ui/react";
import { FiShield, FiCheck, FiX, FiInfo, FiUsers, FiEdit2, FiSettings, FiLock } from "react-icons/fi";
import { useRBAC } from "../../contexts/RBACContext";
import {
  getAllUsers,
  updateUserRole,
  updateRolePermissions,
  initializeSystemRoles,
  migrateSystemRoles,
  areRolesInitialized
} from "../../firebase/roleManagement";
import { useAuth } from "../../contexts/AuthContext";

const RoleManagement = () => {
  const { ROLES, PERMISSION_CATEGORIES, isSuperAdmin, refreshSystemRoles } = useRBAC();
  const { currentUser } = useAuth();
  const [selectedRole, setSelectedRole] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("");
  const [rolesInitialized, setRolesInitialized] = useState(false);
  const [initializingRoles, setInitializingRoles] = useState(false);

  // Permission editor state
  const [editingRole, setEditingRole] = useState(null);
  const [editedPermissions, setEditedPermissions] = useState([]);
  const [editedRoleName, setEditedRoleName] = useState("");
  const [editedDescription, setEditedDescription] = useState("");

  // Modals
  const { isOpen: isUserModalOpen, onOpen: onUserModalOpen, onClose: onUserModalClose } = useDisclosure();
  const { isOpen: isPermModalOpen, onOpen: onPermModalOpen, onClose: onPermModalClose } = useDisclosure();
  const toast = useToast();

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Check if roles are initialized in Firestore
  useEffect(() => {
    const checkInitialization = async () => {
      const initialized = await areRolesInitialized();
      setRolesInitialized(initialized);
    };
    checkInitialization();
  }, []);

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const allUsers = await getAllUsers();
        setUsers(allUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
        toast({
          title: "Error loading users",
          description: error.message,
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [toast]);

  const rolesList = Object.entries(ROLES).map(([key, value]) => ({
    id: key,
    ...value,
  }));

  const getRoleBadgeColor = (roleId) => {
    switch (roleId) {
      case 'superadmin':
        return 'red';
      case 'admin':
        return 'purple';
      case 'couple':
        return 'blue';
      case 'vendor':
        return 'green';
      case 'guest':
        return 'gray';
      default:
        return 'gray';
    }
  };

  const hasRolePermission = (role, permission) => {
    if (role.permissions.includes('*')) return true;
    if (role.permissions.includes(permission)) return true;

    const permissionBase = permission.split('.')[0];
    if (role.permissions.includes(`${permissionBase}.*`)) return true;

    return false;
  };

  // Initialize roles in Firestore
  const handleInitializeRoles = async () => {
    if (!isSuperAdmin()) {
      toast({
        title: "Permission Denied",
        description: "Only Super Admins can initialize system roles.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setInitializingRoles(true);
      await initializeSystemRoles();
      setRolesInitialized(true);
      await refreshSystemRoles();

      toast({
        title: "Roles initialized successfully",
        description: "System roles have been migrated to Firestore.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error initializing roles:", error);
      toast({
        title: "Error initializing roles",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setInitializingRoles(false);
    }
  };

  // Migrate existing roles with new permissions
  const handleMigrateRoles = async () => {
    if (!isSuperAdmin()) {
      toast({
        title: "Permission Denied",
        description: "Only Super Admins can migrate system roles.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setInitializingRoles(true);
      await migrateSystemRoles();
      await refreshSystemRoles();

      toast({
        title: "Roles migrated successfully",
        description: "All roles have been updated with new permissions.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error migrating roles:", error);
      toast({
        title: "Error migrating roles",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setInitializingRoles(false);
    }
  };

  // Handle opening user role edit modal
  const handleEditUserRole = (user) => {
    if (!isSuperAdmin()) {
      toast({
        title: "Permission Denied",
        description: "Only Super Admins can modify user roles.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }
    setSelectedUser(user);
    setNewRole(user.role || "couple");
    onUserModalOpen();
  };

  // Handle opening permission editor
  const handleEditPermissions = (roleId) => {
    if (!isSuperAdmin()) {
      toast({
        title: "Permission Denied",
        description: "Only Super Admins can modify role permissions.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!rolesInitialized) {
      toast({
        title: "Roles not initialized",
        description: "Please initialize system roles in Firestore first.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const role = ROLES[roleId];
    if (role.locked) {
      toast({
        title: "Role is locked",
        description: "This role cannot be modified for security reasons.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setEditingRole(roleId);
    setEditedPermissions(role.permissions || []);
    setEditedRoleName(role.name || "");
    setEditedDescription(role.description || "");
    onPermModalOpen();
  };

  // Handle role update
  const handleUpdateRole = async () => {
    if (!selectedUser || !newRole) return;

    // Prevent changing your own role
    if (selectedUser.id === currentUser.uid) {
      toast({
        title: "Cannot modify own role",
        description: "You cannot change your own role for security reasons.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      await updateUserRole(selectedUser.id, newRole);

      // Update local state
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user.id === selectedUser.id ? { ...user, role: newRole } : user
        )
      );

      toast({
        title: "Role updated successfully",
        description: `${selectedUser.email || selectedUser.id} is now a ${ROLES[newRole]?.name || newRole}.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onUserModalClose();
    } catch (error) {
      console.error("Error updating role:", error);
      toast({
        title: "Error updating role",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Handle saving permission changes
  const handleSavePermissions = async () => {
    if (!editingRole) return;

    try {
      await updateRolePermissions(editingRole, {
        permissions: editedPermissions,
        name: editedRoleName,
        description: editedDescription
      });

      // Refresh roles in context
      await refreshSystemRoles();

      toast({
        title: "Permissions updated successfully",
        description: `${editedRoleName} role has been updated.`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onPermModalClose();
    } catch (error) {
      console.error("Error updating permissions:", error);
      toast({
        title: "Error updating permissions",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Toggle permission in editing list
  const togglePermission = (permission) => {
    setEditedPermissions((prev) => {
      if (prev.includes(permission)) {
        return prev.filter((p) => p !== permission);
      } else {
        return [...prev, permission];
      }
    });
  };

  // Get user count by role
  const getUserCountByRole = (roleId) => {
    return users.filter((user) => (user.role || "couple") === roleId).length;
  };

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <VStack align="start" spacing={1} mb={6}>
          <HStack>
            <Icon as={FiShield} boxSize={6} color="red.500" />
            <Heading size="lg">Role & Permission Management</Heading>
          </HStack>
          <Text color="gray.600">
            Manage system roles and their associated permissions
          </Text>
        </VStack>

        {/* Alert for Non-Super Admins */}
        {!isSuperAdmin() && (
          <Alert status="warning" mb={6} borderRadius="lg">
            <AlertIcon />
            <Box>
              <AlertTitle>Super Admin Access Required</AlertTitle>
              <AlertDescription>
                Only super administrators can modify roles and permissions. This area is view-only for regular admins.
              </AlertDescription>
            </Box>
          </Alert>
        )}

        {/* Alert for Uninitialized Roles */}
        {isSuperAdmin() && !rolesInitialized && (
          <Alert status="info" mb={6} borderRadius="lg">
            <AlertIcon />
            <Box flex="1">
              <AlertTitle>Initialize System Roles</AlertTitle>
              <AlertDescription>
                Roles are currently hardcoded. Initialize them in Firestore to enable dynamic permission management.
              </AlertDescription>
            </Box>
            <Button
              colorScheme="blue"
              size="sm"
              onClick={handleInitializeRoles}
              isLoading={initializingRoles}
              loadingText="Initializing..."
            >
              Initialize Roles
            </Button>
          </Alert>
        )}

        {/* Alert for Migrating Roles with New Permissions */}
        {isSuperAdmin() && rolesInitialized && (
          <Alert status="success" mb={6} borderRadius="lg">
            <AlertIcon />
            <Box flex="1">
              <AlertTitle>Update Role Permissions</AlertTitle>
              <AlertDescription>
                New permissions have been added to the system. Click to update all roles with the latest permission definitions.
              </AlertDescription>
            </Box>
            <Button
              colorScheme="green"
              size="sm"
              onClick={handleMigrateRoles}
              isLoading={initializingRoles}
              loadingText="Migrating..."
            >
              Migrate Roles
            </Button>
          </Alert>
        )}

        {/* Tabs for Role Overview and User Management */}
        <Tabs colorScheme="gold" variant="enclosed">
          <TabList>
            <Tab>
              <HStack>
                <Icon as={FiShield} />
                <Text>Role Overview</Text>
              </HStack>
            </Tab>
            <Tab>
              <HStack>
                <Icon as={FiUsers} />
                <Text>User Management</Text>
              </HStack>
            </Tab>
          </TabList>

          <TabPanels>
            {/* Role Overview Tab */}
            <TabPanel px={0}>

        {/* Role Overview Stats */}
        <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4} mb={6}>
          {rolesList.map((role) => (
            <Card
              key={role.id}
              bg={cardBg}
              cursor="pointer"
              onClick={() => setSelectedRole(role.id)}
              borderWidth={selectedRole === role.id ? "2px" : "1px"}
              borderColor={selectedRole === role.id ? `${getRoleBadgeColor(role.id)}.500` : "gray.200"}
              transition="all 0.2s"
              _hover={{ transform: "translateY(-4px)", shadow: "lg" }}
            >
              <CardBody textAlign="center">
                <Stat>
                  <StatLabel>
                    <Badge colorScheme={getRoleBadgeColor(role.id)} fontSize="xs">
                      {role.name}
                    </Badge>
                  </StatLabel>
                  <StatNumber fontSize="2xl" mt={2}>
                    {role.permissions.includes('*') ? '∞' : role.permissions.length}
                  </StatNumber>
                  <StatHelpText fontSize="xs">
                    {role.permissions.includes('*') ? 'All permissions' : 'Permissions'}
                  </StatHelpText>
                </Stat>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>

        {/* Roles Overview Table */}
        <Card bg={cardBg} mb={6}>
          <CardHeader>
            <Heading size="md">System Roles</Heading>
          </CardHeader>
          <CardBody>
            <TableContainer>
              <Table variant="simple">
                <Thead>
                  <Tr>
                    <Th>Role</Th>
                    <Th>Description</Th>
                    <Th>Permission Level</Th>
                    <Th>Status</Th>
                    {isSuperAdmin() && rolesInitialized && <Th>Actions</Th>}
                  </Tr>
                </Thead>
                <Tbody>
                  {rolesList.map((role) => (
                    <Tr
                      key={role.id}
                      _hover={{ bg: "gray.50" }}
                    >
                      <Td>
                        <HStack>
                          <Icon as={FiShield} color={`${getRoleBadgeColor(role.id)}.500`} />
                          <Badge colorScheme={getRoleBadgeColor(role.id)}>
                            {role.name}
                          </Badge>
                          {role.locked && (
                            <Icon as={FiLock} boxSize={3} color="gray.400" />
                          )}
                        </HStack>
                      </Td>
                      <Td>
                        <Text fontSize="sm">{role.description}</Text>
                      </Td>
                      <Td>
                        <Text fontSize="sm" fontWeight="semibold">
                          {role.permissions.includes('*') ? 'Full Access' : `${role.permissions.length} Permissions`}
                        </Text>
                      </Td>
                      <Td>
                        <Badge colorScheme="green">Active</Badge>
                      </Td>
                      {isSuperAdmin() && rolesInitialized && (
                        <Td>
                          <Button
                            size="sm"
                            leftIcon={<Icon as={FiSettings} />}
                            colorScheme="purple"
                            variant="ghost"
                            onClick={() => handleEditPermissions(role.id)}
                            isDisabled={role.locked}
                          >
                            Edit Permissions
                          </Button>
                        </Td>
                      )}
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableContainer>
          </CardBody>
        </Card>

        {/* Permission Matrix */}
        <Card bg={cardBg}>
          <CardHeader>
            <VStack align="start" spacing={1}>
              <Heading size="md">Permission Matrix</Heading>
              <Text fontSize="sm" color="gray.600">
                View which permissions each role has access to
              </Text>
            </VStack>
          </CardHeader>
          <CardBody>
            <Accordion allowMultiple defaultIndex={[0]}>
              {Object.entries(PERMISSION_CATEGORIES).map(([categoryKey, category]) => (
                <AccordionItem key={categoryKey}>
                  <AccordionButton>
                    <Box flex="1" textAlign="left">
                      <HStack>
                        <Icon as={FiInfo} color="blue.500" />
                        <Text fontWeight="semibold">{category.label}</Text>
                        <Badge ml={2}>{category.permissions.length} permissions</Badge>
                      </HStack>
                    </Box>
                    <AccordionIcon />
                  </AccordionButton>
                  <AccordionPanel pb={4}>
                    <TableContainer>
                      <Table size="sm" variant="simple">
                        <Thead>
                          <Tr>
                            <Th>Permission</Th>
                            {rolesList.map((role) => (
                              <Th key={role.id} textAlign="center">
                                <Badge colorScheme={getRoleBadgeColor(role.id)} fontSize="xs">
                                  {role.name}
                                </Badge>
                              </Th>
                            ))}
                          </Tr>
                        </Thead>
                        <Tbody>
                          {category.permissions.map((permission) => (
                            <Tr key={permission}>
                              <Td>
                                <Text fontSize="sm" fontFamily="mono">{permission}</Text>
                              </Td>
                              {rolesList.map((role) => (
                                <Td key={role.id} textAlign="center">
                                  {hasRolePermission(role, permission) ? (
                                    <Icon as={FiCheck} color="green.500" boxSize={5} />
                                  ) : (
                                    <Icon as={FiX} color="red.300" boxSize={5} />
                                  )}
                                </Td>
                              ))}
                            </Tr>
                          ))}
                        </Tbody>
                      </Table>
                    </TableContainer>
                  </AccordionPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </CardBody>
        </Card>

        {/* Role Details (if selected) */}
        {selectedRole && (
          <Card bg={cardBg} mt={6}>
            <CardHeader>
              <HStack>
                <Icon as={FiShield} color={`${getRoleBadgeColor(selectedRole)}.500`} boxSize={6} />
                <Heading size="md">
                  {ROLES[selectedRole].name} Role Details
                </Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack align="stretch" spacing={6}>
                <Box>
                  <Text fontWeight="semibold" mb={2}>Description</Text>
                  <Text color="gray.600">{ROLES[selectedRole].description}</Text>
                </Box>

                <Divider />

                <Box>
                  <Text fontWeight="semibold" mb={3}>Permissions ({ROLES[selectedRole].permissions.length})</Text>
                  <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={3}>
                    {ROLES[selectedRole].permissions.includes('*') ? (
                      <Card bg="green.50" borderWidth="1px" borderColor="green.200">
                        <CardBody>
                          <HStack>
                            <Icon as={FiCheck} color="green.600" />
                            <Text fontSize="sm" fontWeight="semibold" color="green.700">
                              Full System Access
                            </Text>
                          </HStack>
                          <Text fontSize="xs" color="green.600" mt={1}>
                            This role has unrestricted access to all features
                          </Text>
                        </CardBody>
                      </Card>
                    ) : (
                      ROLES[selectedRole].permissions.map((permission) => (
                        <Card key={permission} bg="blue.50" borderWidth="1px" borderColor="blue.200">
                          <CardBody py={2}>
                            <HStack>
                              <Icon as={FiCheck} color="blue.600" boxSize={4} />
                              <Text fontSize="sm" fontFamily="mono" color="blue.700">
                                {permission}
                              </Text>
                            </HStack>
                          </CardBody>
                        </Card>
                      ))
                    )}
                  </SimpleGrid>
                </Box>

                <Alert status="info" borderRadius="md">
                  <AlertIcon />
                  <Box>
                    <AlertTitle fontSize="sm">Role Modification</AlertTitle>
                    <AlertDescription fontSize="xs">
                      Role modifications require super admin access and should be made carefully to maintain system security.
                    </AlertDescription>
                  </Box>
                </Alert>
              </VStack>
            </CardBody>
          </Card>
        )}
            </TabPanel>

            {/* User Management Tab */}
            <TabPanel px={0}>
              {/* User Statistics */}
              <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4} mb={6}>
                {rolesList.map((role) => (
                  <Card key={role.id} bg={cardBg}>
                    <CardBody textAlign="center">
                      <Stat>
                        <StatLabel>
                          <Badge colorScheme={getRoleBadgeColor(role.id)} fontSize="xs">
                            {role.name}
                          </Badge>
                        </StatLabel>
                        <StatNumber fontSize="2xl" mt={2}>
                          {loading ? <Spinner size="sm" /> : getUserCountByRole(role.id)}
                        </StatNumber>
                        <StatHelpText fontSize="xs">Users</StatHelpText>
                      </Stat>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>

              {/* User List */}
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack justify="space-between">
                    <VStack align="start" spacing={1}>
                      <Heading size="md">All Users</Heading>
                      <Text fontSize="sm" color="gray.600">
                        {loading ? "Loading..." : `${users.length} total users`}
                      </Text>
                    </VStack>
                    {!isSuperAdmin() && (
                      <Badge colorScheme="orange" fontSize="sm" p={2}>
                        View Only Mode
                      </Badge>
                    )}
                  </HStack>
                </CardHeader>
                <CardBody>
                  {loading ? (
                    <Box textAlign="center" py={10}>
                      <Spinner size="xl" color="gold.500" />
                      <Text mt={4} color="gray.600">Loading users...</Text>
                    </Box>
                  ) : users.length === 0 ? (
                    <Box textAlign="center" py={10}>
                      <Icon as={FiUsers} boxSize={12} color="gray.400" mb={4} />
                      <Text color="gray.600">No users found</Text>
                    </Box>
                  ) : (
                    <TableContainer>
                      <Table variant="simple">
                        <Thead>
                          <Tr>
                            <Th>Email</Th>
                            <Th>Current Role</Th>
                            <Th>Status</Th>
                            <Th>Created</Th>
                            {isSuperAdmin() && <Th>Actions</Th>}
                          </Tr>
                        </Thead>
                        <Tbody>
                          {users.map((user) => (
                            <Tr key={user.id}>
                              <Td>
                                <Text fontSize="sm" fontWeight="medium">
                                  {user.email || "N/A"}
                                </Text>
                                {user.id === currentUser?.uid && (
                                  <Badge colorScheme="blue" fontSize="xs" ml={2}>
                                    You
                                  </Badge>
                                )}
                              </Td>
                              <Td>
                                <Badge colorScheme={getRoleBadgeColor(user.role || "couple")}>
                                  {ROLES[user.role || "couple"]?.name || "Couple"}
                                </Badge>
                              </Td>
                              <Td>
                                <Badge colorScheme={user.status === "active" ? "green" : "gray"}>
                                  {user.status || "active"}
                                </Badge>
                              </Td>
                              <Td>
                                <Text fontSize="sm" color="gray.600">
                                  {user.createdAt?.toDate?.().toLocaleDateString() || "N/A"}
                                </Text>
                              </Td>
                              {isSuperAdmin() && (
                                <Td>
                                  <Button
                                    size="sm"
                                    leftIcon={<Icon as={FiEdit2} />}
                                    colorScheme="blue"
                                    variant="ghost"
                                    onClick={() => handleEditUserRole(user)}
                                    isDisabled={user.id === currentUser?.uid}
                                  >
                                    Edit Role
                                  </Button>
                                </Td>
                              )}
                            </Tr>
                          ))}
                        </Tbody>
                      </Table>
                    </TableContainer>
                  )}
                </CardBody>
              </Card>
            </TabPanel>
          </TabPanels>
        </Tabs>

        {/* User Role Edit Modal */}
        <Modal isOpen={isUserModalOpen} onClose={onUserModalClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Edit User Role</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4} align="stretch">
                <Box>
                  <Text fontWeight="semibold" mb={1}>User Email</Text>
                  <Text color="gray.600">{selectedUser?.email || "N/A"}</Text>
                </Box>

                <Box>
                  <Text fontWeight="semibold" mb={1}>Current Role</Text>
                  <Badge colorScheme={getRoleBadgeColor(selectedUser?.role || "couple")} fontSize="sm">
                    {ROLES[selectedUser?.role || "couple"]?.name || "Couple"}
                  </Badge>
                </Box>

                <Divider />

                <Box>
                  <Text fontWeight="semibold" mb={2}>New Role</Text>
                  <Select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="Select new role"
                  >
                    {rolesList.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </Select>
                </Box>

                {newRole && (
                  <Alert status="info" borderRadius="md">
                    <AlertIcon />
                    <Box>
                      <AlertDescription fontSize="sm">
                        {ROLES[newRole]?.description}
                      </AlertDescription>
                    </Box>
                  </Alert>
                )}
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onUserModalClose}>
                Cancel
              </Button>
              <Button
                colorScheme="blue"
                onClick={handleUpdateRole}
                isDisabled={!newRole || newRole === selectedUser?.role}
              >
                Update Role
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>

        {/* Permission Editor Modal */}
        <Modal isOpen={isPermModalOpen} onClose={onPermModalClose} size="xl">
          <ModalOverlay />
          <ModalContent maxW="900px">
            <ModalHeader>
              <HStack>
                <Icon as={FiSettings} color="blue.500" />
                <Text>Edit Role Permissions: {editedRoleName}</Text>
              </HStack>
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={6} align="stretch">
                {/* Role Basic Info */}
                <Box>
                  <Text fontWeight="semibold" mb={2}>Role Name</Text>
                  <Input
                    value={editedRoleName}
                    onChange={(e) => setEditedRoleName(e.target.value)}
                    placeholder="Role name"
                  />
                </Box>

                <Box>
                  <Text fontWeight="semibold" mb={2}>Description</Text>
                  <Textarea
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    placeholder="Role description"
                    rows={2}
                  />
                </Box>

                <Divider />

                {/* Permissions by Category */}
                <Box>
                  <Text fontWeight="semibold" mb={3}>
                    Permissions ({editedPermissions.length} selected)
                  </Text>
                  <Accordion allowMultiple defaultIndex={Object.keys(PERMISSION_CATEGORIES).map((_, i) => i)}>
                    {Object.entries(PERMISSION_CATEGORIES).map(([categoryKey, category]) => (
                      <AccordionItem key={categoryKey}>
                        <AccordionButton>
                          <Box flex="1" textAlign="left">
                            <HStack>
                              <Icon as={FiInfo} color="blue.500" />
                              <Text fontWeight="semibold">{category.label}</Text>
                              <Badge ml={2}>
                                {category.permissions.filter(p => editedPermissions.includes(p)).length}/
                                {category.permissions.length}
                              </Badge>
                            </HStack>
                          </Box>
                          <AccordionIcon />
                        </AccordionButton>
                        <AccordionPanel pb={4}>
                          <Stack spacing={2}>
                            {category.permissions.map((permission) => (
                              <Checkbox
                                key={permission}
                                isChecked={editedPermissions.includes(permission)}
                                onChange={() => togglePermission(permission)}
                              >
                                <Text fontSize="sm" fontFamily="mono">{permission}</Text>
                              </Checkbox>
                            ))}
                          </Stack>
                        </AccordionPanel>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </Box>

                <Alert status="warning" borderRadius="md">
                  <AlertIcon />
                  <Box>
                    <AlertDescription fontSize="sm">
                      Changes will affect all users with the {editedRoleName} role immediately.
                    </AlertDescription>
                  </Box>
                </Alert>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onPermModalClose}>
                Cancel
              </Button>
              <Button
                colorScheme="blue"
                leftIcon={<Icon as={FiCheck} />}
                onClick={handleSavePermissions}
              >
                Save Permissions
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

export default RoleManagement;
