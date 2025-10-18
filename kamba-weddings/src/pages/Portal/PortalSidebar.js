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
  Icon,
} from "@chakra-ui/react";
import { NavLink, useParams } from "react-router-dom";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import {
  ViewIcon,
  TimeIcon,
  ArrowBackIcon,
  StarIcon,
} from "@chakra-ui/icons";
import { useGuestRolePermissions } from "../../hooks/useGuestRolePermissions";

export default function PortalSidebar({ onClose, ...rest }) {
  const { guest, logoutGuest } = useGuestAuth();
  const { weddingId } = useParams();
  const [weddingSettings, setWeddingSettings] = useState(null);
  const { hasPermission, loading: permissionsLoading } = useGuestRolePermissions();

  useEffect(() => {
    const loadWeddingSettings = async () => {
      if (!weddingId) return;

      try {
        const weddingRef = doc(db, "weddings", weddingId);
        const weddingSnap = await getDoc(weddingRef);

        if (weddingSnap.exists()) {
          setWeddingSettings(weddingSnap.data());
        }
      } catch (error) {
        console.error("Error loading wedding settings:", error);
      }
    };

    loadWeddingSettings();
  }, [weddingId]);

  const allLinkItems = [
    {
      name: "Guest Experience",
      icon: StarIcon,
      to: `/portal/${weddingId}/guest-home`,
      alwaysShow: true, // Portal home is always accessible
    },
    {
      name: "Timeline",
      icon: TimeIcon,
      to: `/portal/${weddingId}/timeline`,
      requiresSetting: "allowTimelineViewing",
      requiredPermission: "timeline.read", // RBAC permission
    },
    {
      name: "Gallery",
      icon: ViewIcon,
      to: `/portal/${weddingId}/gallery`,
      requiresSetting: "allowPhotoViewing",
      requiredPermission: "photos.view", // RBAC permission
    },
  ];

  // Filter links based on BOTH wedding settings AND RBAC permissions
  const linkItems = allLinkItems.filter((item) => {
    if (item.alwaysShow) return true;

    // Hide until settings load
    if (!weddingSettings || permissionsLoading) return false;

    // Check RBAC permission first
    if (item.requiredPermission && !hasPermission(item.requiredPermission)) {
      return false;
    }

    // Check wedding setting
    if (item.requiresSetting) {
      // Check if setting exists and is explicitly true
      // Default to false if setting doesn't exist (secure by default for new features)
      const settingValue = weddingSettings[item.requiresSetting];
      return settingValue === true;
    }

    return true;
  });

  // Don't render if no wedding ID is available
  if (!weddingId) {
    return null;
  }

  return (
    <Box
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      w={{ base: "full", md: 60 }}
      pos="fixed"
      h="full"
      {...rest}
    >
      <Flex h="20" alignItems="center" mx="8" justifyContent="space-between">
        <Heading size="md" color="brand.500">
          Wedding Portal
        </Heading>
        <CloseButton display={{ base: "flex", md: "none" }} onClick={onClose} />
      </Flex>
      <VStack align="stretch" spacing={2} as="nav" px={4}>
        {linkItems.map((link) => (
          <Link
            as={NavLink}
            to={link.to}
            key={link.name}
            onClick={onClose}
            style={{ textDecoration: "none" }}
            _focus={{ boxShadow: "none" }}
          >
            <HStack
              py="2"
              px="4"
              borderRadius="lg"
              _hover={{ bg: "brand.100", color: "brand.700" }}
            >
              <Icon as={link.icon} />
              <Text>{link.name}</Text>
            </HStack>
          </Link>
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
            Welcome, {guest?.name}
          </Text>
          <Button onClick={logoutGuest} size="sm" leftIcon={<ArrowBackIcon />}>
            Exit Portal
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}
