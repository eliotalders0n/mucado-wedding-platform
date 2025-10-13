import { useState, useEffect } from "react";
import {
  Box,
  Text,
  Image,
  Badge,
  VStack,
  HStack,
  Card,
  CardBody,
  Skeleton,
  Avatar,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  IconButton,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { getPhotoUrl, formatDate, getCategoryEmoji, getCategoryLabel } from "../../../utils/photoUtils";
import PhotoCard from "./PhotoCard";
import VideoPlayer from "./VideoPlayer";

/**
 * Grid of photos with full-screen modal viewer
 * @param {array} photos - Array of photo objects to display
 * @param {boolean} loading - Loading state for photos
 */
export default function AlbumGrid({ photos, loading }) {
  const [imageUrls, setImageUrls] = useState({});
  const [urlLoading, setUrlLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Fetch download URLs for all photos
  useEffect(() => {
    const fetchUrls = async () => {
      if (!photos || photos.length === 0) {
        setUrlLoading(false);
        return;
      }

      setUrlLoading(true);
      const urlMap = {};

      await Promise.all(
        photos.map(async (photo) => {
          if (photo.storagePath) {
            const url = await getPhotoUrl(photo.storagePath);
            if (url) {
              urlMap[photo.id] = url;
            }
          }
        })
      );

      setImageUrls(urlMap);
      setUrlLoading(false);
    };

    fetchUrls();
  }, [photos]);

  const openPhoto = (photo, index) => {
    setSelectedPhoto(photo);
    setCurrentIndex(index);
    onOpen();
  };

  const nextPhoto = () => {
    const nextIndex = (currentIndex + 1) % photos.length;
    setSelectedPhoto(photos[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const prevPhoto = () => {
    const prevIndex = currentIndex === 0 ? photos.length - 1 : currentIndex - 1;
    setSelectedPhoto(photos[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  // Loading skeletons
  if (loading || urlLoading) {
    return (
      <VStack spacing={4} w="full">
        {[...Array(3)].map((_, i) => (
          <Card key={i} borderRadius="2xl" overflow="hidden" w="full">
            <Skeleton>
              <Box minH="400px" />
            </Skeleton>
            <Box p={4}>
              <HStack spacing={3} w="full">
                <Skeleton borderRadius="full">
                  <Avatar size="sm" />
                </Skeleton>
                <VStack align="start" spacing={1} flex={1}>
                  <Skeleton height="20px" width="120px" />
                  <Skeleton height="16px" width="80px" />
                </VStack>
              </HStack>
            </Box>
          </Card>
        ))}
      </VStack>
    );
  }

  // Empty state
  if (!photos || photos.length === 0) {
    return (
      <Box textAlign="center" py={16}>
        <Text fontSize="4xl" mb={4}>
          📷
        </Text>
        <Text fontSize="lg" fontWeight="semibold" mb={2} color="gray.600">
          No memories yet
        </Text>
        <Text
          fontSize="sm"
          color="gray.500"
          maxW="250px"
          mx="auto"
          lineHeight="1.6"
        >
          Be the first to share beautiful moments from this celebration
        </Text>
      </Box>
    );
  }

  return (
    <>
      {/* Photo Grid */}
      <VStack spacing={6} w="full">
        {photos.map((photo, index) => {
          const imageUrl = imageUrls[photo.id];
          return (
            <PhotoCard
              key={photo.id}
              photo={photo}
              imageUrl={imageUrl}
              onClick={() => openPhoto(photo, index)}
            />
          );
        })}
      </VStack>

      {/* Full Screen Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="full">
        <ModalOverlay bg="black" />
        <ModalContent bg="black" m={0}>
          <ModalCloseButton color="white" size="lg" zIndex={3} />

          {/* Navigation Arrows */}
          {photos.length > 1 && (
            <>
              <IconButton
                icon={<ChevronLeftIcon />}
                position="absolute"
                left={4}
                top="50%"
                transform="translateY(-50%)"
                zIndex={3}
                color="white"
                bg="blackAlpha.600"
                _hover={{ bg: "blackAlpha.800" }}
                borderRadius="full"
                size="lg"
                onClick={prevPhoto}
              />
              <IconButton
                icon={<ChevronRightIcon />}
                position="absolute"
                right={4}
                top="50%"
                transform="translateY(-50%)"
                zIndex={3}
                color="white"
                bg="blackAlpha.600"
                _hover={{ bg: "blackAlpha.800" }}
                borderRadius="full"
                size="lg"
                onClick={nextPhoto}
              />
            </>
          )}

          <ModalBody p={0} display="flex" flexDirection="column" minH="100vh">
            {selectedPhoto && (
              <>
                {/* Image/Video Container */}
                <Box
                  flex={1}
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  p={4}
                >
                  {selectedPhoto.type === "video" ? (
                    <VideoPlayer
                      src={imageUrls[selectedPhoto.id]}
                      contentType={selectedPhoto.contentType}
                    />
                  ) : (
                    <Image
                      src={imageUrls[selectedPhoto.id]}
                      alt={selectedPhoto.caption || "Wedding photo"}
                      maxW="100%"
                      maxH="70vh"
                      objectFit="contain"
                    />
                  )}
                </Box>

                {/* Photo Info Card */}
                <Card
                  bg="blackAlpha.800"
                  backdropFilter="blur(20px)"
                  color="white"
                  borderRadius="0"
                  borderTopRadius="2xl"
                  mt="auto"
                >
                  <CardBody p={6}>
                    <VStack align="stretch" spacing={4}>
                      {/* Caption */}
                      {selectedPhoto.caption && (
                        <Text fontSize="lg" lineHeight="1.6">
                          {selectedPhoto.caption}
                        </Text>
                      )}

                      {/* Metadata */}
                      <HStack justify="space-between" align="center">
                        <HStack spacing={3}>
                          <Avatar
                            size="md"
                            name={selectedPhoto.uploadedBy || "Guest"}
                            bg="brand.500"
                            color="white"
                          />
                          <VStack align="start" spacing={1}>
                            <Text fontSize="md" fontWeight="semibold">
                              {selectedPhoto.uploadedBy || "Anonymous Guest"}
                            </Text>
                            <HStack spacing={2}>
                              <Badge
                                colorScheme="brand"
                                variant="solid"
                                borderRadius="full"
                                px={2}
                              >
                                {getCategoryEmoji(selectedPhoto.category)}{" "}
                                {getCategoryLabel(selectedPhoto.category)}
                              </Badge>
                              {selectedPhoto.createdAt && (
                                <Text fontSize="sm" color="gray.300">
                                  {formatDate(selectedPhoto.createdAt)}
                                </Text>
                              )}
                            </HStack>
                          </VStack>
                        </HStack>
                      </HStack>

                      {/* Photo Counter */}
                      {photos.length > 1 && (
                        <Text fontSize="sm" color="gray.400" textAlign="center">
                          {currentIndex + 1} of {photos.length}
                        </Text>
                      )}
                    </VStack>
                  </CardBody>
                </Card>
              </>
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
