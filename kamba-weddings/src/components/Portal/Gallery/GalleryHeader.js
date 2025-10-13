import { Box, Text } from "@chakra-ui/react";

/**
 * Gallery page header with title and photo count
 * @param {number} totalPhotos - Total number of photos in gallery
 * @param {boolean} loading - Loading state for photos
 */
export default function GalleryHeader({ totalPhotos, loading }) {
  return (
    <Box
      bg="white"
      borderBottom="1px"
      borderColor="gray.100"
      px={4}
      py={4}
      position="sticky"
      top={0}
      zIndex={10}
    >
      <Text fontSize="lg" fontWeight="bold" textAlign="center" mb={1}>
        Wedding Gallery
      </Text>
      {!loading && (
        <Text fontSize="sm" color="gray.600" textAlign="center">
          {totalPhotos} {totalPhotos === 1 ? 'memory' : 'memories'} shared by guests
        </Text>
      )}
    </Box>
  );
}
