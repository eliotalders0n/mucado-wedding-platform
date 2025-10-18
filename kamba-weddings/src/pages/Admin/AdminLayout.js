import {
  Box,
  Flex,
  HStack,
  VStack,
  Text,
  Icon,
  useColorModeValue,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useDisclosure,
  IconButton,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Badge,
  Button,
} from "@chakra-ui/react";
import {
  HamburgerIcon,
  SettingsIcon,
  ViewIcon,
  CalendarIcon,
  StarIcon,
  InfoIcon,
  ChevronDownIcon,
  BellIcon,
  ArrowBackIcon,
  AtSignIcon,
  AttachmentIcon,
  ExternalLinkIcon,
  LockIcon,
} from "@chakra-ui/icons";
import { FiShield } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useRBAC } from "../../contexts/RBACContext";

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { currentUser, logout } = useAuth();
  const { userRole, hasPermission, isSuperAdmin, ROLES } = useRBAC();

  const bg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");
  const sidebarBg = useColorModeValue("gray.50", "gray.900");

  const navigationItems = [
    {
      name: "Dashboard",
      icon: StarIcon,
      path: "/admin",
      description: "System overview",
      permission: null, // Always visible to admins
    },
    {
      name: "User Management",
      icon: AtSignIcon,
      path: "/admin/users",
      description: "Couples & accounts",
      permission: "users.read",
    },
    {
      name: "Role Management",
      icon: FiShield,
      path: "/admin/roles",
      description: "Roles & permissions",
      permission: null,
      superAdminOnly: true,
    },
    {
      name: "Wedding Management",
      icon: CalendarIcon,
      path: "/admin/weddings",
      description: "All wedding data",
      permission: "weddings.read",
    },
    {
      name: "Vendor Management",
      icon: ArrowBackIcon,
      path: "/admin/vendors",
      description: "Service providers",
      permission: "weddings.read",
    },
    {
      name: "Finance Management",
      icon: AttachmentIcon,
      path: "/admin/finance",
      description: "Revenue & payouts",
      permission: "settings.read",
    },
    {
      name: "Content Review",
      icon: ViewIcon,
      path: "/admin/content",
      description: "Photo moderation",
      permission: "photos.read",
    },
    {
      name: "Guest Experience",
      icon: ExternalLinkIcon,
      path: "/admin/qr",
      description: "Analytics",
      permission: "guests.read",
    },
    {
      name: "Analytics",
      icon: InfoIcon,
      path: "/admin/analytics",
      description: "Business insights",
      permission: "reports.read",
    },
    {
      name: "System Settings",
      icon: SettingsIcon,
      path: "/admin/settings",
      description: "Global configuration",
      permission: "settings.read",
    },
  ];

  const canAccessItem = (item) => {
    if (item.superAdminOnly) {
      return isSuperAdmin();
    }
    if (!item.permission) {
      return true; // No permission required
    }
    return hasPermission(item.permission);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const getRoleBadgeColor = () => {
    switch (userRole) {
      case 'superadmin':
        return 'red';
      case 'admin':
        return 'purple';
      default:
        return 'gray';
    }
  };

  const isActivePath = (path) => {
    if (path === "/admin") {
      return location.pathname === "/admin";
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = ({ onClose, ...rest }) => (
    <Box
      bg={sidebarBg}
      borderRight="1px"
      borderRightColor={borderColor}
      w={{ base: "full", md: 60 }}
      pos="fixed"
      h="full"
      {...rest}
    >
      <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
        <VStack align="start" spacing={0}>
          <Text fontSize="lg" fontWeight="bold" color="blue.600">
            Appfusion Admin
          </Text>
          <Text fontSize="xs" color="gray.500">
            Kamba Weddings System
          </Text>
        </VStack>
      </Flex>

      <VStack align="stretch" spacing={1} px={4}>
        {navigationItems.filter(canAccessItem).map((item) => (
          <Box
            key={item.name}
            as="button"
            w="full"
            p={3}
            borderRadius="lg"
            textAlign="left"
            bg={isActivePath(item.path) ? "blue.100" : "transparent"}
            color={isActivePath(item.path) ? "blue.800" : "gray.700"}
            _hover={{
              bg: isActivePath(item.path) ? "blue.100" : "gray.100",
              transform: "translateX(4px)",
            }}
            transition="all 0.2s"
            onClick={() => {
              navigate(item.path);
              onClose && onClose();
            }}
          >
            <HStack spacing={3}>
              <Icon
                as={item.icon}
                color={isActivePath(item.path) ? "blue.600" : "gray.500"}
              />
              <VStack align="start" spacing={0} flex={1}>
                <HStack>
                  <Text fontSize="sm" fontWeight="500">
                    {item.name}
                  </Text>
                  {item.superAdminOnly && (
                    <Badge colorScheme="red" fontSize="xs">SA</Badge>
                  )}
                </HStack>
                <Text fontSize="xs" color="gray.500">
                  {item.description}
                </Text>
              </VStack>
            </HStack>
          </Box>
        ))}
      </VStack>

      <Box position="absolute" bottom="4" left="4" right="4">
        <Box
          p={3}
          bg="orange.50"
          borderRadius="lg"
          border="1px"
          borderColor="orange.200"
        >
          <VStack spacing={2}>
            <HStack w="full" justify="space-between">
              <Text fontSize="xs" fontWeight="600" color="orange.800">
                System Status
              </Text>
              <Badge colorScheme="green" size="sm">
                Healthy
              </Badge>
            </HStack>
            <Text fontSize="xs" color="orange.700">
              All services operational
            </Text>
          </VStack>
        </Box>
      </Box>
    </Box>
  );

  const MobileNav = ({ onOpen, ...rest }) => (
    <Flex
      ml={{ base: 0, md: 60 }}
      px={{ base: 4, md: 4 }}
      height="20"
      alignItems="center"
      bg={bg}
      borderBottomWidth="1px"
      borderBottomColor={borderColor}
      justifyContent={{ base: "space-between", md: "flex-end" }}
      {...rest}
    >
      <IconButton
        display={{ base: "flex", md: "none" }}
        onClick={onOpen}
        variant="outline"
        aria-label="open menu"
        icon={<HamburgerIcon />}
      />

      <Text
        display={{ base: "flex", md: "none" }}
        fontSize="lg"
        fontWeight="bold"
        color="blue.600"
      >
        Appfusion Admin
      </Text>

      <HStack spacing={{ base: 2, md: 6 }}>
        <IconButton
          size="lg"
          variant="ghost"
          aria-label="notifications"
          icon={<BellIcon />}
          position="relative"
        >
          <Badge
            position="absolute"
            top="1px"
            right="1px"
            px={2}
            py={1}
            colorScheme="red"
            fontSize="0.8em"
            borderRadius="full"
          >
            3
          </Badge>
        </IconButton>

        <Menu>
          <MenuButton
            as={Button}
            size="sm"
            variant="ghost"
            cursor="pointer"
            rightIcon={<ChevronDownIcon />}
          >
            <HStack spacing={2}>
              <Avatar
                size="sm"
                name={currentUser?.displayName || currentUser?.email}
                src={currentUser?.photoURL}
                bg="blue.500"
              />
              <VStack
                display={{ base: "none", md: "flex" }}
                alignItems="flex-start"
                spacing="1px"
                ml="2"
              >
                <Text fontSize="sm" fontWeight="600">
                  {currentUser?.displayName || currentUser?.email?.split('@')[0]}
                </Text>
                <HStack spacing={1}>
                  <Badge colorScheme={getRoleBadgeColor()} fontSize="xs">
                    {ROLES[userRole]?.name || 'User'}
                  </Badge>
                </HStack>
              </VStack>
            </HStack>
          </MenuButton>
          <MenuList>
            <MenuItem icon={<CalendarIcon />} onClick={() => navigate('/planning')}>
              Planning Dashboard
            </MenuItem>
            <MenuItem icon={<SettingsIcon />} onClick={() => navigate('/admin/settings')}>
              Admin Settings
            </MenuItem>
            <MenuItem icon={<InfoIcon />}>Support</MenuItem>
            <MenuDivider />
            <MenuItem icon={<ArrowBackIcon />} color="red.500" onClick={handleLogout}>
              Sign Out
            </MenuItem>
          </MenuList>
        </Menu>
      </HStack>
    </Flex>
  );

  return (
    <Box minH="100vh" bg={useColorModeValue("gray.50", "gray.900")}>
      <SidebarContent
        onClose={onClose}
        display={{ base: "none", md: "block" }}
      />

      <Drawer
        autoFocus={false}
        isOpen={isOpen}
        placement="left"
        onClose={onClose}
        returnFocusOnClose={false}
        onOverlayClick={onClose}
        size="full"
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Appfusion Admin</DrawerHeader>
          <DrawerBody p={0}>
            <SidebarContent onClose={onClose} />
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      <MobileNav onOpen={onOpen} />

      <Box ml={{ base: 0, md: 60 }} transition="margin-left 0.3s">
        {children}
      </Box>
    </Box>
  );
};

export default AdminLayout;
