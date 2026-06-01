import {
  Box,
  VStack,
  Link,
  Text,
  Button,
  HStack,
  Heading,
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

export const planningNavSections = [
  {
    key: "main",
    items: [
      { to: "/planning", label: "Dashboard", icon: InfoOutlineIcon, end: true },
      { to: "/planning/checklist", label: "Checklist", icon: CopyIcon },
      { to: "/planning/budget", label: "Budget", icon: SettingsIcon },
      { to: "/planning/guests", label: "Guests", icon: ChatIcon },
      { to: "/planning/invitation", label: "Invitation", icon: EditIcon },
    ],
  },
  {
    key: "portal",
    heading: "GUEST EXPERIENCE",
    items: [
      { to: "/planning/portal-settings", label: "Portal Settings", icon: LinkIcon },
      { to: "/planning/timeline", label: "Timeline", icon: TimeIcon },
      { to: "/planning/photos", label: "Photo Gallery", icon: ViewIcon },
    ],
  },
  {
    key: "planner",
    heading: "PROFESSIONAL",
    items: [
      { to: "/planning/profile", label: "Professional Profile", icon: EditIcon },
      { to: "/planning/inquiries", label: "Inquiries", icon: EmailIcon },
    ],
  },
];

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
          MUCADO
        </Heading>
        <CloseButton display={{ base: "flex", md: "none" }} onClick={onClose} />
      </Flex>
      <VStack align="stretch" spacing={2} as="nav" px={4}>
        {planningNavSections.map((section) => (
          <Box key={section.key}>
            {section.heading && (
              <Box pt={4} pb={2}>
                <Text fontSize="xs" fontWeight="bold" color="gray.500" px={3}>
                  {section.heading}
                </Text>
              </Box>
            )}
            <VStack align="stretch" spacing={2}>
              {section.items.map((item) => {
                const IconComponent = item.icon;

                return (
                  <Link
                    key={item.to}
                    as={NavLink}
                    to={item.to}
                    sx={linkStyles}
                    style={({ isActive }) =>
                      isActive ? activeLinkStyles : undefined
                    }
                    end={item.end}
                    onClick={onClose}
                  >
                    <HStack>
                      <IconComponent /> <Text>{item.label}</Text>
                    </HStack>
                  </Link>
                );
              })}
            </VStack>
          </Box>
        ))}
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
