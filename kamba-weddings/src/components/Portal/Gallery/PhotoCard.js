import {
  Box,
  Text,
  Image,
  Badge,
  VStack,
  HStack,
  Card,
  CardBody,
  CardFooter,
  Avatar,
  Spinner,
} from "@chakra-ui/react";
import { TimeIcon } from "@chakra-ui/icons";
import {
  formatDate,
  getCategoryEmoji,
  getCategoryLabel,
} from "../../../utils/photoUtils";
import { FiVideo } from "react-icons/fi";

/**
 * Individual photo card component for gallery view
 * @param {object} photo - Photo data object
 * @param {string} imageUrl - Firebase Storage URL for the photo
 * @param {function} onClick - Click handler for opening full-screen view
 */
export default function PhotoCard({ photo, imageUrl, onClick }) {
  // Show loading state while photo URL is being fetched
  if (!imageUrl) {
    return (
      <Card borderRadius="2xl" overflow="hidden" bg="gray.100" minH="400px">
        <CardBody
          p={0}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Spinner size="lg" color="gray.400" />
        </CardBody>
      </Card>
    );
  }

  return (
    <Card
      borderRadius="2xl"
      overflow="hidden"
      cursor="pointer"
      onClick={onClick}
      _hover={{ transform: "scale(1.02)" }}
      transition="all 0.2s"
      boxShadow="lg"
      bg="white"
    >
      <CardBody p={0}>
        <Box position="relative">
          {photo.type === "video" ? (
            <Box
              minH="400px"
              bg="gray.900"
              display="flex"
              alignItems="center"
              justifyContent="center"
              color="white"
            >
              <VStack spacing={2}>
                <Text fontSize="4xl">
                  <FiVideo />
                </Text>
                <Text fontSize="sm" fontWeight="semibold">
                  Tap to play video
                </Text>
              </VStack>
            </Box>
          ) : (
            <Image
              src={imageUrl}
              alt={photo.caption || "Wedding photo"}
              w="full"
              minH="400px"
              maxH="600px"
              objectFit="cover"
            />
          )}

          {/* Category Badge */}
          <Badge
            position="absolute"
            top={3}
            left={3}
            colorScheme="blackAlpha"
            variant="solid"
            borderRadius="full"
            px={3}
            py={1}
            bg="blackAlpha.700"
            color="white"
            fontSize="xs"
            backdropFilter="blur(10px)"
          >
            {getCategoryEmoji(photo.category)}{" "}
            {getCategoryLabel(photo.category)}
          </Badge>
        </Box>
      </CardBody>

      <CardFooter p={4}>
        <VStack align="stretch" spacing={3} w="full">
          {/* Caption */}
          {photo.caption && (
            <Text fontSize="md" lineHeight="1.5" color="gray.800">
              {photo.caption}
            </Text>
          )}

          {/* Metadata */}
          <HStack justify="space-between" align="center">
            <HStack spacing={3}>
              <Avatar
                size="sm"
                name={photo.uploadedBy || "Guest"}
                bg="brand.500"
                color="white"
                fontSize="xs"
              />
              <VStack align="start" spacing={0}>
                <Text fontSize="sm" fontWeight="semibold" color="gray.800">
                  {photo.uploadedBy || "Anonymous Guest"}
                </Text>
                {photo.createdAt && (
                  <HStack spacing={1}>
                    <TimeIcon color="gray.500" boxSize={3} />
                    <Text fontSize="xs" color="gray.500">
                      {formatDate(photo.createdAt)}
                    </Text>
                  </HStack>
                )}
              </VStack>
            </HStack>
          </HStack>
        </VStack>
      </CardFooter>
    </Card>
  );
}
