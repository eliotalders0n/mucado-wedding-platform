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

  const linkItems = [
    {
      name: "Guest Experience",
      icon: StarIcon,
      to: `/portal/${weddingId}/guest-home`,
    },
    { name: "Gallery", icon: ViewIcon, to: `/portal/${weddingId}/gallery` },
    { name: "Timeline", icon: TimeIcon, to: `/portal/${weddingId}/timeline` },
    { name: "Uploads", icon: ArrowUpIcon, to: `/portal/${weddingId}/uploads` },
    {
      name: "Wedding Album",
      icon: CalendarIcon,
      to: `/portal/${weddingId}/album`,
    },
  ];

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
