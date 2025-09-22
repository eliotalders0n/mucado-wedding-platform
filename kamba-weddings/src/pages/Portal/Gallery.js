import { useState, useEffect, useRef } from "react";
import {
  Box,
  Text,
  Image,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Skeleton,
  Alert,
  AlertIcon,
  Badge,
  VStack,
  HStack,
  Card,
  CardBody,
  CardFooter,
  Container,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  IconButton,
  Avatar,
  Spinner,
  Heading,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Progress,
} from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import { getPhotos } from "../../firebase/firestore";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  TimeIcon,
  LockIcon,
  AddIcon,
} from "@chakra-ui/icons";

const getPhotoUrl = async (storagePath) => {
  try {
    const storage = getStorage();
    const url = await getDownloadURL(ref(storage, storagePath));
    return url;
  } catch (error) {
    console.error("Error getting download URL:", error);
    return null;
  }
};

const formatDate = (timestamp) => {
  if (!timestamp) return "";
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatTime = (seconds) => {
  if (isNaN(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

const VideoPlayer = ({ src, contentType }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState(null);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration);
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const handleSeek = (newTime) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleRewind = () => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = Math.max(0, video.currentTime - 10);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleFastForward = () => {
    const video = videoRef.current;
    if (!video) return;
    const newTime = Math.min(duration, video.currentTime + 10);
    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (newVolume) => {
    const video = videoRef.current;
    if (!video) return;
    video.volume = newVolume;
    setVolume(newVolume);
  };

  const showControlsTemporarily = () => {
    setShowControls(true);
    if (controlsTimeout) {
      clearTimeout(controlsTimeout);
    }
    const timeout = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 5000); // Longer timeout for better UX
    setControlsTimeout(timeout);
  };

  const handleMouseMove = () => {
    showControlsTemporarily();
  };

  const handleVideoClick = () => {
    togglePlayPause();
    showControlsTemporarily();
  };

  const handleTouchStart = () => {
    showControlsTemporarily();
  };

  return (
    <Box
      position="relative"
      w="100%"
      maxW="100%"
      maxH="70vh"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setShowControls(true)}
      onTouchStart={handleTouchStart}
      onClick={handleVideoClick}
      cursor="pointer"
    >
      <video
        ref={videoRef}
        src={src}
        type={contentType}
        style={{
          width: "100%",
          maxHeight: "70vh",
          objectFit: "contain",
        }}
      />

      {/* Custom Controls Overlay */}
      <Box
        position="absolute"
        bottom={0}
        left={0}
        right={0}
        bg="blackAlpha.900"
        p={4}
        opacity={showControls ? 1 : 0}
        transition="opacity 0.3s"
        backdropFilter="blur(10px)"
        borderTopRadius="lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Progress Bar */}
        <Slider
          aria-label="Video progress"
          value={currentTime}
          min={0}
          max={duration || 100}
          onChange={handleSeek}
          mb={3}
          focusThumbOnChange={false}
        >
          <SliderTrack bg="whiteAlpha.300">
            <SliderFilledTrack bg="white" />
          </SliderTrack>
          <SliderThumb bg="white" />
        </Slider>

        {/* Control Buttons and Time */}
        <HStack justify="space-between" align="center">
          <HStack spacing={2}>
            {/* Rewind 10s */}
            <IconButton
              icon={
                <VStack spacing={0}>
                  <Text fontSize="xs">⏪</Text>
                  <Text fontSize="xs">10s</Text>
                </VStack>
              }
              size="sm"
              variant="ghost"
              color="white"
              onClick={handleRewind}
              aria-label="Rewind 10 seconds"
              bg="whiteAlpha.100"
              _hover={{ bg: "whiteAlpha.200" }}
            />

            {/* Play/Pause */}
            <IconButton
              icon={
                <Box fontSize="xl">
                  {isPlaying ? "⏸️" : "▶️"}
                </Box>
              }
              size="lg"
              variant="ghost"
              color="white"
              onClick={togglePlayPause}
              aria-label={isPlaying ? "Pause" : "Play"}
              bg="whiteAlpha.200"
              _hover={{ bg: "whiteAlpha.300" }}
            />

            {/* Fast Forward 10s */}
            <IconButton
              icon={
                <VStack spacing={0}>
                  <Text fontSize="xs">⏩</Text>
                  <Text fontSize="xs">10s</Text>
                </VStack>
              }
              size="sm"
              variant="ghost"
              color="white"
              onClick={handleFastForward}
              aria-label="Fast forward 10 seconds"
              bg="whiteAlpha.100"
              _hover={{ bg: "whiteAlpha.200" }}
            />
          </HStack>

          {/* Time Display */}
          <Text color="white" fontSize="sm" fontFamily="mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </Text>

          {/* Volume Control - Hidden on mobile */}
          <Box w={{ base: "0", md: "100px" }} display={{ base: "none", md: "block" }}>
            <Slider
              aria-label="Volume"
              value={volume}
              min={0}
              max={1}
              step={0.1}
              onChange={handleVolumeChange}
              focusThumbOnChange={false}
            >
              <SliderTrack bg="whiteAlpha.300">
                <SliderFilledTrack bg="white" />
              </SliderTrack>
              <SliderThumb bg="white" size="12px" />
            </Slider>
          </Box>
        </HStack>
      </Box>
    </Box>
  );
};

const PhotoCard = ({ photo, imageUrl, onClick }) => {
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
                <Text fontSize="4xl">🎬</Text>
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
};

const getCategoryEmoji = (category) => {
  const categoryMap = {
    engagement: "💍",
    chilanga_mulilo: "🔥",
    reception: "🎉",
    final_day: "👰",
    other: "✨",
  };
  return categoryMap[category] || "✨";
};

const getCategoryLabel = (category) => {
  const categoryMap = {
    engagement: "Engagement",
    chilanga_mulilo: "Chilanga Mulilo",
    reception: "Reception",
    final_day: "Final Day",
    other: "Other Moments",
  };
  return categoryMap[category] || "Other Moments";
};


const AlbumGrid = ({ photos, loading }) => {
  const [imageUrls, setImageUrls] = useState({});
  const [urlLoading, setUrlLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isOpen, onOpen, onClose } = useDisclosure();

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

  if (loading || urlLoading) {
    return (
      <VStack spacing={4} w="full">
        {[...Array(3)].map((_, i) => (
          <Card key={i} borderRadius="2xl" overflow="hidden" w="full">
            <Skeleton>
              <Box minH="400px" />
            </Skeleton>
            <CardFooter>
              <HStack spacing={3} w="full">
                <Skeleton borderRadius="full">
                  <Avatar size="sm" />
                </Skeleton>
                <VStack align="start" spacing={1} flex={1}>
                  <Skeleton height="20px" width="120px" />
                  <Skeleton height="16px" width="80px" />
                </VStack>
              </HStack>
            </CardFooter>
          </Card>
        ))}
      </VStack>
    );
  }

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
};

export default function Gallery() {
  const { weddingId } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [weddingSettings, setWeddingSettings] = useState(null);
  const [loadingSettings, setLoadingSettings] = useState(true);
  const db = getFirestore();

  const categories = [
    { key: "all", label: "✨ All Memories", emoji: "✨" },
    { key: "engagement", label: "💍 Engagement", emoji: "💍" },
    { key: "chilanga_mulilo", label: "🔥 Chilanga Mulilo", emoji: "🔥" },
    { key: "reception", label: "🎉 Reception", emoji: "🎉" },
    { key: "final_day", label: "👰 Final Day", emoji: "👰" },
    { key: "other", label: "✨ Other Moments", emoji: "✨" },
  ];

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
      } finally {
        setLoadingSettings(false);
      }
    };

    loadWeddingSettings();
  }, [weddingId, db]);

  useEffect(() => {
    const loadPhotos = async () => {
      if (!weddingId) return;

      try {
        setLoading(true);
        const allPhotos = await getPhotos(weddingId);

        // Group photos by category and add 'all' category
        const photosByCategory = { all: allPhotos };
        categories.slice(1).forEach((cat) => {
          photosByCategory[cat.key] = allPhotos.filter(
            (photo) =>
              photo.category === cat.key ||
              (!photo.category && cat.key === "other")
          );
        });

        setPhotos(photosByCategory);
        setError(null);
      } catch (err) {
        console.error("Error loading photos:", err);
        setError("Failed to load photos");
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, [weddingId]);

  if (error) {
    return (
      <Container maxW="md" py={8}>
        <Alert status="error" borderRadius="xl">
          <AlertIcon />
          {error}
        </Alert>
      </Container>
    );
  }

  if (loadingSettings) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={4}>
          <Text>Loading...</Text>
        </VStack>
      </Container>
    );
  }

  if (weddingSettings && weddingSettings.allowPhotoViewing === false) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={6} textAlign="center">
          <LockIcon boxSize={16} color="gray.400" />
          <Heading size="lg" color="gray.600">
            Photo Gallery Disabled
          </Heading>
          <Text color="gray.500" maxW="400px" lineHeight="1.6">
            Photo viewing has been disabled for this wedding portal. Please
            contact the couple if you believe this is an error.
          </Text>
          <Alert status="info" borderRadius="xl">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Alternative Options</Text>
              <Text fontSize="sm">
                You can still view the timeline and guest experience to see
                other wedding information.
              </Text>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  const getTotalPhotos = () => {
    return photos.all ? photos.all.length : 0;
  };

  return (
    <Container maxW="md" p={0} minH="100vh">
      {/* Header */}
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
            {getTotalPhotos()} memories shared by guests
          </Text>
        )}
      </Box>

      {/* Category Tabs */}
      <Box bg="white" borderBottom="1px" borderColor="gray.100" px={2}>
        <Tabs variant="unstyled" colorScheme="brand">
          <TabList
            overflowX="auto"
            overflowY="hidden"
            sx={{
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
            }}
          >
            {categories.map((category) => {
              const count = photos[category.key]?.length || 0;
              return (
                <Tab
                  key={category.key}
                  _selected={{
                    color: "brand.600",
                    borderBottom: "2px solid",
                    borderColor: "brand.600",
                  }}
                  whiteSpace="nowrap"
                  px={4}
                  py={3}
                  fontSize="sm"
                  fontWeight="semibold"
                >
                  <HStack spacing={1}>
                    <Text>{category.emoji}</Text>
                    <Text>{category.label.replace(/^[^\s]+\s/, "")}</Text>
                    {!loading && count > 0 && category.key !== "all" && (
                      <Badge
                        colorScheme="brand"
                        variant="solid"
                        borderRadius="full"
                        fontSize="xs"
                        minW="20px"
                        h="20px"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                      >
                        {count}
                      </Badge>
                    )}
                  </HStack>
                </Tab>
              );
            })}
          </TabList>

          <TabPanels>
            {categories.map((category) => (
              <TabPanel key={category.key} p={4}>
                <AlbumGrid
                  photos={photos[category.key] || []}
                  loading={loading}
                />
              </TabPanel>
            ))}
          </TabPanels>
        </Tabs>
      </Box>

      {/* Floating Camera Button */}
      {weddingSettings && weddingSettings.allowPhotoUploads !== false && (
        <IconButton
          icon={<AddIcon />}
          size="lg"
          colorScheme="brand"
          position="fixed"
          bottom={{ base: "110px", md: "30px" }}
          right="20px"
          borderRadius="full"
          boxShadow="2xl"
          zIndex={100}
          onClick={() => navigate(`/portal/${weddingId}/uploads`)}
          _hover={{
            transform: "scale(1.1)",
            boxShadow: "3xl",
          }}
          transition="all 0.2s"
          bg="brand.500"
          color="white"
          _active={{ transform: "scale(0.95)" }}
        />
      )}
    </Container>
  );
}
