import {
  Box,
  VStack,
  Link,
  Text,
  Button,
  HStack,
  Heading,
  Spacer,
  CloseButton,
  Flex,
} from "@chakra-ui/react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  InfoOutlineIcon,
  CopyIcon,
  SettingsIcon,
  ChatIcon,
  ExternalLinkIcon,
  TimeIcon,
  ViewIcon,
  LinkIcon,
  EditIcon,
  EmailIcon,
} from "@chakra-ui/icons";

export default function Sidebar({ onClose, ...rest }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const linkStyles = {
    display: "flex",
    alignItems: "center",
    width: "100%",
    padding: "8px 12px",
    borderRadius: "md",
    _hover: {
      bg: "gray.200",
    },
  };

  const activeLinkStyles = {
    fontWeight: "bold",
    bg: "brand.100",
    color: "brand.700",
  };

  return (
    <Box
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      w={{ base: "full", md: 250 }}
      pos="fixed"
      h="full"
      {...rest}
    >
      <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
        <Heading size="md" color="brand.500">
          Kamba Weddings
        </Heading>
        <CloseButton display={{ base: "flex", md: "none" }} onClick={onClose} />
      </Flex>
      <VStack align="stretch" spacing={2} as="nav" px={4}>
        <Link
          as={NavLink}
          to="/planning"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          end
          onClick={onClose}
        >
          <HStack>
            <InfoOutlineIcon /> <Text>Dashboard</Text>
          </HStack>
        </Link>
        <Link
          as={NavLink}
          to="/planning/checklist"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <CopyIcon /> <Text>Checklist</Text>
          </HStack>
        </Link>
        <Link
          as={NavLink}
          to="/planning/budget"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <SettingsIcon /> <Text>Budget</Text>
          </HStack>
        </Link>
        <Link
          as={NavLink}
          to="/planning/guests"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <ChatIcon /> <Text>Guests</Text>
          </HStack>
        </Link>

        <Link
          as={NavLink}
          to="/planning/invitation"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <EditIcon /> <Text>Invitation</Text>
          </HStack>
        </Link>

        {/* Portal Management Section */}
        <Box pt={4} pb={2}>
          <Text fontSize="xs" fontWeight="bold" color="gray.500" px={3}>
            GUEST PORTAL
          </Text>
        </Box>

        <Link
          as={NavLink}
          to="/planning/portal-settings"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <LinkIcon /> <Text>Portal Settings</Text>
          </HStack>
        </Link>

        <Link
          as={NavLink}
          to="/planning/timeline"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <TimeIcon /> <Text>Timeline</Text>
          </HStack>
        </Link>

        <Link
          as={NavLink}
          to="/planning/photos"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <ViewIcon /> <Text>Photo Gallery</Text>
          </HStack>
        </Link>

        {/* Planner Section */}
        <Box pt={4} pb={2}>
          <Text fontSize="xs" fontWeight="bold" color="gray.500" px={3}>
            PLANNER
          </Text>
        </Box>

        <Link
          as={NavLink}
          to="/planning/profile"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <EditIcon /> <Text>Planner Profile</Text>
          </HStack>
        </Link>

        <Link
          as={NavLink}
          to="/planning/inquiries"
          sx={linkStyles}
          style={({ isActive }) => (isActive ? activeLinkStyles : undefined)}
          onClick={onClose}
        >
          <HStack>
            <EmailIcon /> <Text>Inquiries</Text>
          </HStack>
        </Link>
      </VStack>
      <Box
        pos="absolute"
        bottom="0"
        w="full"
        p={4}
        borderTopWidth="1px"
        borderColor="gray.200"
      >
        <VStack align="stretch" spacing={3}>
          <Text fontSize="sm" noOfLines={1}>
            {currentUser?.email}
          </Text>
          <Button
            onClick={handleLogout}
            size="sm"
            colorScheme="blackAlpha"
            leftIcon={<ExternalLinkIcon />}
          >
            Logout
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}