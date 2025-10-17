import {
  Box,
  HStack,
  VStack,
  IconButton,
  Text,
  useColorModeValue,
} from "@chakra-ui/react";
import { NavLink, useParams, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import {
  StarIcon,
  ViewIcon,
  TimeIcon,
  AddIcon,
} from "@chakra-ui/icons";
import { useGuestRolePermissions } from "../../hooks/useGuestRolePermissions";

export default function PortalBottomNav() {
  const { weddingId } = useParams();
  const location = useLocation();
  const [weddingSettings, setWeddingSettings] = useState(null);
  const { hasPermission, loading: permissionsLoading } = useGuestRolePermissions();
  const bg = useColorModeValue("white", "gray.800");
  const borderColor = useColorModeValue("gray.200", "gray.700");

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

  const allNavItems = [
    {
      label: "Gallery",
      icon: ViewIcon,
      to: `/portal/${weddingId}/gallery`,
      activePattern: new RegExp(`^/portal/${weddingId}/gallery`),
      requiresSetting: "allowPhotoViewing",
      requiredPermission: "photos.view", // RBAC permission
    },
    {
      label: "Experience",
      icon: StarIcon,
      to: `/portal/${weddingId}`,
      activePattern: new RegExp(`^/portal/${weddingId}/?$`),
      alwaysShow: true, // Portal home is always accessible
    },
    {
      label: "Timeline",
      icon: TimeIcon,
      to: `/portal/${weddingId}/timeline`,
      activePattern: new RegExp(`^/portal/${weddingId}/timeline`),
      requiresSetting: "allowTimelineViewing",
      requiredPermission: "timeline.read", // RBAC permission
    },
    {
      label: "Upload",
      icon: AddIcon,
      to: `/portal/${weddingId}/uploads`,
      activePattern: new RegExp(`^/portal/${weddingId}/uploads`),
      requiresSetting: "allowPhotoUploads",
      requiredPermission: "photos.upload", // RBAC permission
    },
  ];

  // Filter navigation items based on BOTH wedding settings AND RBAC permissions
  const navItems = allNavItems.filter((item) => {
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

  if (!weddingId) return null;

  const isActive = (item) => {
    return item.activePattern.test(location.pathname);
  };

  return (
    <Box
      position="fixed"
      bottom={0}
      left={0}
      right={0}
      bg={bg}
      borderTopWidth="1px"
      borderTopColor={borderColor}
      px={2}
      py={2}
      display={{ base: "block", md: "none" }}
      zIndex={1000}
      shadow="lg"
    >
      <HStack justify="space-around" align="center">
        {navItems.map((item) => {
          const active = isActive(item);
          return (
            <VStack
              as={NavLink}
              to={item.to}
              key={item.label}
              spacing={1}
              flex={1}
              align="center"
              py={2}
              px={1}
              borderRadius="lg"
              _hover={{ bg: "gray.100" }}
              transition="all 0.2s"
              color={active ? "brand.600" : "gray.500"}
              textDecoration="none"
              _focus={{ boxShadow: "none" }}
            >
              <IconButton
                icon={<item.icon />}
                variant="ghost"
                colorScheme={active ? "brand" : "gray"}
                size="sm"
                bg={active ? "brand.50" : "transparent"}
                color={active ? "brand.600" : "gray.500"}
                _hover={{ bg: active ? "brand.100" : "gray.100" }}
                minW="44px"
                h="44px"
                borderRadius="xl"
                aria-label={item.label}
              />
              <Text
                fontSize="xs"
                fontWeight={active ? "600" : "500"}
                color={active ? "brand.600" : "gray.500"}
                textAlign="center"
                lineHeight="1"
              >
                {item.label}
              </Text>
            </VStack>
          );
        })}
      </HStack>
    </Box>
  );
}
