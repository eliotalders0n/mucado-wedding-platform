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
import { getFirestore, doc, getDoc } from "firebase/firestore";
import {
  ViewIcon,
  TimeIcon,
  ArrowUpIcon,
  ArrowBackIcon,
  StarIcon,
  CalendarIcon,
} from "@chakra-ui/icons";

export default function PortalSidebar({ onClose, ...rest }) {
  const { guest, logoutGuest } = useGuestAuth();
  const { weddingId } = useParams();
  const [weddingSettings, setWeddingSettings] = useState(null);
  const db = getFirestore();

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
  }, [weddingId, db]);

  const allLinkItems = [
    {
      name: "Gallery",
      icon: ViewIcon,
      to: `/portal/${weddingId}/gallery`,
      requiresSetting: "allowPhotoViewing",
    },
    {
      name: "Guest Experience",
      icon: StarIcon,
      to: `/portal/${weddingId}/guest-home`,
      alwaysShow: true,
    },
    {
      name: "Timeline",
      icon: TimeIcon,
      to: `/portal/${weddingId}/timeline`,
      alwaysShow: true,
    },
    // {
    //   name: "Uploads",
    //   icon: ArrowUpIcon,
    //   to: `/portal/${weddingId}/uploads`,
    //   requiresSetting: 'allowPhotoUploads',
    // },
    // {
    //   name: "Wedding Album",
    //   icon: CalendarIcon,
    //   to: `/portal/${weddingId}/album`,
    //   requiresSetting: 'allowPhotoViewing',
    // },
  ];

  // Filter links based on wedding settings
  const linkItems = allLinkItems.filter((item) => {
    if (item.alwaysShow) return true;
    if (!weddingSettings) return false; // Hide until settings load
    if (item.requiresSetting) {
      return weddingSettings[item.requiresSetting] !== false;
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
