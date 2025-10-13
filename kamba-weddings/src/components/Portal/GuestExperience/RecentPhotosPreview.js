import {
  Box,
  Text,
  Heading,
  Button,
  Card,
  CardBody,
  SimpleGrid,
  Image,
  AspectRatio,
  Badge,
  Flex,
  Skeleton,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

/**
 * Recent photos preview component
 * @param {Array} recentPhotos - Array of recent photo objects with URLs
 * @param {string} weddingId - Wedding ID for routing
 */
export default function RecentPhotosPreview({ recentPhotos, weddingId }) {
  if (!recentPhotos || recentPhotos.length === 0) return null;

  return (
    <Card>
      <CardBody>
        <Flex align="center" mb={6} direction={{ base: "column", sm: "row" }} gap={4}>
          <Box flex={1}>
            <Heading size="lg" color="gray.800">
              Recent Memories
            </Heading>
            <Text color="gray.600" mt={1}>
              Latest photos shared by guests
            </Text>
          </Box>
          <Button
            as={RouterLink}
            to={`/portal/${weddingId}/gallery`}
            colorScheme="brand"
            variant="outline"
            size="sm"
            width={{ base: "full", sm: "auto" }}
          >
            View All Photos
          </Button>
        </Flex>

        <SimpleGrid
          columns={{ base: 3, sm: 4, md: 6 }}
          spacing={{ base: 2, md: 4 }}
        >
          {recentPhotos.map((photo) => (
            <AspectRatio ratio={1} key={photo.id}>
              <Box position="relative">
                {photo.url ? (
                  <Image
                    src={photo.url}
                    objectFit="cover"
                    rounded="md"
                    alt={photo.caption || "Wedding photo"}
                  />
                ) : (
                  <Skeleton height="100%" />
                )}
                {photo.uploadedBy && (
                  <Badge
                    position="absolute"
                    bottom={1}
                    left={1}
                    colorScheme="blackAlpha"
                    variant="solid"
                    fontSize="2xs"
                  >
                    {photo.uploadedBy}
                  </Badge>
                )}
              </Box>
            </AspectRatio>
          ))}
        </SimpleGrid>
      </CardBody>
    </Card>
  );
}
