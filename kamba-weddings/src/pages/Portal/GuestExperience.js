import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Card,
  CardBody,
  Badge,
  Button,
  SimpleGrid,
  Icon,
  HStack,
  Skeleton,
  SkeletonText,
  Alert,
  AlertIcon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Avatar,
  AvatarGroup,
  Progress,
  Flex,
  Spacer,
  Image,
  AspectRatio,
  Divider,
} from "@chakra-ui/react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  CalendarIcon,
  TimeIcon,
  ViewIcon,
  ArrowUpIcon,
  StarIcon,
} from "@chakra-ui/icons";
import {
  getWedding,
  getPhotos,
  getTimelineEvents,
  getGuests,
} from "../../firebase/firestore";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

export default function GuestExperience() {
  const { weddingId } = useParams();
  const { guest } = useGuestAuth();
  const [wedding, setWedding] = useState(null);
  const [portalData, setPortalData] = useState({
    photos: [],
    timelineEvents: [],
    guests: [],
    recentPhotos: [],
    loading: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeddingData = async () => {
      try {
        const weddingData = await getWedding(weddingId);
        setWedding(weddingData);
      } catch (error) {
        console.error("Error loading wedding:", error);
      }
    };

    const loadPortalData = async () => {
      try {
        const [photos, timelineEvents, guests] = await Promise.all([
          getPhotos(weddingId),
          getTimelineEvents(weddingId),
          getGuests(weddingId),
        ]);

        // Get recent photos with URLs
        const recentPhotos = photos.slice(0, 6);
        const photosWithUrls = await Promise.all(
          recentPhotos.map(async (photo) => {
            if (photo.storagePath) {
              try {
                const storage = getStorage();
                const url = await getDownloadURL(
                  ref(storage, photo.storagePath)
                );
                return { ...photo, url };
              } catch (error) {
                console.error("Error loading photo URL:", error);
                return photo;
              }
            }
            return photo;
          })
        );

        setPortalData({
          photos,
          timelineEvents,
          guests,
          recentPhotos: photosWithUrls,
          loading: false,
        });
      } catch (error) {
        console.error("Error loading portal data:", error);
        setPortalData((prev) => ({ ...prev, loading: false }));
      }
    };

    if (weddingId) {
      setLoading(true);
      Promise.all([loadWeddingData(), loadPortalData()]).finally(() => {
        setLoading(false);
      });
    }
  }, [weddingId]);

  const formatWeddingDate = (date) => {
    if (!date) return "Date TBD";
    return new Date(date).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatWeddingTime = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDaysUntilWedding = () => {
    if (!wedding?.date) return null;
    const weddingDate = new Date(wedding.date);
    const today = new Date();
    const diffTime = weddingDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getNextTimelineEvent = () => {
    if (!portalData.timelineEvents.length) return null;
    const now = new Date();
    const today = now.toDateString();

    return portalData.timelineEvents.find((event) => {
      if (event.status === "completed") return false;
      // For demo purposes, show next scheduled event
      return event.status === "scheduled" || event.status === "in_progress";
    });
  };

  if (loading) {
    return (
      <Container maxW="7xl" py={{ base: 4, md: 8 }} px={{ base: 2, md: 4 }}>
        <VStack spacing={{ base: 6, md: 8 }} align="stretch">
          <Box textAlign="center">
            <Skeleton height="60px" mb={4} />
            <SkeletonText mt={4} noOfLines={3} spacing={4} />
          </Box>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {[...Array(6)].map((_, i) => (
              <Card variant="outline" key={i}>
                <CardBody>
                  <Skeleton height="200px" />
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>
        </VStack>
      </Container>
    );
  }

  if (!wedding) {
    return (
      <Container maxW="7xl" py={{ base: 4, md: 8 }} px={{ base: 2, md: 4 }}>
        <VStack spacing={{ base: 6, md: 8 }} align="center">
          <Alert status="error">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Wedding Not Found</Text>
              <Text fontSize="sm">
                The wedding you're looking for doesn't exist or has been
                removed.
              </Text>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  const daysUntil = getDaysUntilWedding();
  const nextEvent = getNextTimelineEvent();
  const totalPhotos = portalData.photos.length;
  const uniqueContributors = new Set(
    portalData.photos.map((p) => p.uploadedBy).filter(Boolean)
  ).size;

  return (
    <Container maxW="7xl" py={{ base: 4, md: 8 }} px={{ base: 2, md: 4 }}>
      <VStack spacing={{ base: 6, md: 8 }} align="stretch">
        {/* Welcome Header */}
        <Box
          textAlign="center"
          bg="brand.50"
          p={{ base: 6, md: 8 }}
          rounded={{ base: "xl", md: "2xl" }}
          position="relative"
        >
          <VStack spacing={4}>
            <Heading
              size={{ base: "xl", md: "2xl" }}
              color="brand.600"
              fontFamily="serif"
            >
              {wedding.bride && wedding.groom
                ? `${wedding.bride} & ${wedding.groom}`
                : wedding.title || "Wedding Celebration"}
            </Heading>

            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.600"
              fontWeight="medium"
            >
              {formatWeddingDate(wedding.date)}
            </Text>

            {wedding.venue && (
              <HStack spacing={2}>
                <Icon as={CalendarIcon} color="gold.500" />
                <Text color="gray.600" fontSize={{ base: "md", md: "lg" }}>
                  {wedding.venue}
                </Text>
              </HStack>
            )}

            {guest && (
              <Badge
                colorScheme="gold"
                variant="solid"
                fontSize={{ base: "sm", md: "md" }}
                px={{ base: 3, md: 4 }}
                py={1}
              >
                Welcome, {guest.name}!
              </Badge>
            )}
          </VStack>

          {daysUntil !== null && (
            <Box
              position="absolute"
              top={{ base: 2, md: 4 }}
              right={{ base: 2, md: 4 }}
            >
              <Card size="sm" variant="solid" bg="white" shadow="md">
                <CardBody textAlign="center" py={3}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="bold"
                    color="brand.600"
                  >
                    {daysUntil > 0
                      ? daysUntil
                      : daysUntil === 0
                      ? "TODAY!"
                      : "Past"}
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    {daysUntil > 0
                      ? "days to go"
                      : daysUntil === 0
                      ? "Wedding Day"
                      : "days ago"}
                  </Text>
                </CardBody>
              </Card>
            </Box>
          )}
        </Box>

        {/* Custom Welcome Message */}
        {wedding.portalMessage && (
          <Alert
            status="info"
            borderRadius="xl"
            bg="blue.50"
            borderColor="blue.200"
          >
            <AlertIcon />
            <Box>
              <Text fontSize="md" color="blue.800">
                {wedding.portalMessage}
              </Text>
            </Box>
          </Alert>
        )}

        {/* Portal Stats */}
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 4, md: 6 }}>
          <Stat
            textAlign="center"
            bg="white"
            p={{ base: 4, md: 6 }}
            rounded="xl"
            shadow="md"
          >
            <StatNumber fontSize={{ base: "2xl", md: "3xl" }} color="brand.600">
              {totalPhotos}
            </StatNumber>
            <StatLabel color="gray.600">Photos Shared</StatLabel>
            <StatHelpText>by guests</StatHelpText>
          </Stat>

          <Stat
            textAlign="center"
            bg="white"
            p={{ base: 4, md: 6 }}
            rounded="xl"
            shadow="md"
          >
            <StatNumber fontSize={{ base: "2xl", md: "3xl" }} color="gold.600">
              {uniqueContributors}
            </StatNumber>
            <StatLabel color="gray.600">Contributors</StatLabel>
            <StatHelpText>sharing memories</StatHelpText>
          </Stat>

          <Stat
            textAlign="center"
            bg="white"
            p={{ base: 4, md: 6 }}
            rounded="xl"
            shadow="md"
          >
            <StatNumber
              fontSize={{ base: "2xl", md: "3xl" }}
              color="elegant.600"
            >
              {portalData.timelineEvents.length}
            </StatNumber>
            <StatLabel color="gray.600">Timeline Events</StatLabel>
            <StatHelpText>planned</StatHelpText>
          </Stat>

          <Stat
            textAlign="center"
            bg="white"
            p={{ base: 4, md: 6 }}
            rounded="xl"
            shadow="md"
          >
            <StatNumber
              fontSize={{ base: "2xl", md: "3xl" }}
              color="purple.600"
            >
              {portalData.guests.length}
            </StatNumber>
            <StatLabel color="gray.600">Guests</StatLabel>
            <StatHelpText>invited</StatHelpText>
          </Stat>
        </SimpleGrid>

        {/* Next Event */}
        {nextEvent && (
          <Card
            bg="gradient-to-r from-gold.50 to-brand.50"
            borderColor="gold.200"
            borderWidth="1px"
          >
            <CardBody>
              <Flex align="center">
                <Box flex={1}>
                  <HStack mb={2}>
                    <Icon as={TimeIcon} color="gold.600" boxSize={5} />
                    <Badge colorScheme="gold" variant="solid">
                      Coming Up Next
                    </Badge>
                  </HStack>
                  <Heading size="lg" color="gray.800" mb={2}>
                    {nextEvent.title}
                  </Heading>
                  <Text color="gray.600" mb={2}>
                    {nextEvent.description}
                  </Text>
                  <HStack spacing={4}>
                    <Text fontWeight="semibold" color="gold.700">
                      {nextEvent.time}
                    </Text>
                    {nextEvent.location && (
                      <Text color="gray.600">📍 {nextEvent.location}</Text>
                    )}
                  </HStack>
                </Box>
                <Button
                  as={RouterLink}
                  to={`/portal/${weddingId}/timeline`}
                  colorScheme="gold"
                  variant="outline"
                  leftIcon={<TimeIcon />}
                >
                  View Full Timeline
                </Button>
              </Flex>
            </CardBody>
          </Card>
        )}

        {/* Quick Actions */}
        <Card>
          <CardBody>
            <Heading size="lg" mb={6} color="gray.800" textAlign="center">
              What would you like to do?
            </Heading>
            <SimpleGrid
              columns={{ base: 1, sm: 2, md: 2, lg: 4 }}
              spacing={{ base: 4, md: 6 }}
            >
              <Card
                variant="outline"
                _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                transition="all 0.2s"
              >
                <CardBody textAlign="center" py={{ base: 6, md: 8 }}>
                  <Icon
                    as={ViewIcon}
                    boxSize={{ base: 10, md: 12 }}
                    color="brand.500"
                    mb={4}
                  />
                  <Heading size="md" mb={3} color="gray.800">
                    View Gallery
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mb={4}>
                    Browse {totalPhotos} photos shared by guests
                  </Text>
                  <Button
                    as={RouterLink}
                    to={`/portal/${weddingId}/gallery`}
                    colorScheme="brand"
                    variant="outline"
                    size="sm"
                    width="full"
                  >
                    Open Gallery
                  </Button>
                </CardBody>
              </Card>

              <Card
                variant="outline"
                _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                transition="all 0.2s"
              >
                <CardBody textAlign="center" py={{ base: 6, md: 8 }}>
                  <Icon
                    as={TimeIcon}
                    boxSize={{ base: 10, md: 12 }}
                    color="gold.500"
                    mb={4}
                  />
                  <Heading size="md" mb={3} color="gray.800">
                    Wedding Timeline
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mb={4}>
                    See what's happening and when
                  </Text>
                  <Button
                    as={RouterLink}
                    to={`/portal/${weddingId}/timeline`}
                    colorScheme="gold"
                    variant="outline"
                    size="sm"
                    width="full"
                  >
                    View Timeline
                  </Button>
                </CardBody>
              </Card>

              <Card
                variant="outline"
                _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                transition="all 0.2s"
              >
                <CardBody textAlign="center" py={{ base: 6, md: 8 }}>
                  <Icon
                    as={ArrowUpIcon}
                    boxSize={{ base: 10, md: 12 }}
                    color="elegant.500"
                    mb={4}
                  />
                  <Heading size="md" mb={3} color="gray.800">
                    Share Photos
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mb={4}>
                    Upload your favorite moments
                  </Text>
                  <Button
                    as={RouterLink}
                    to={`/portal/${weddingId}/uploads`}
                    colorScheme="elegant"
                    variant="outline"
                    size="sm"
                    width="full"
                  >
                    Upload Photos
                  </Button>
                </CardBody>
              </Card>

              <Card
                variant="outline"
                _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
                transition="all 0.2s"
              >
                <CardBody textAlign="center" py={{ base: 6, md: 8 }}>
                  <Icon
                    as={StarIcon}
                    boxSize={{ base: 10, md: 12 }}
                    color="purple.500"
                    mb={4}
                  />
                  <Heading size="md" mb={3} color="gray.800">
                    Wedding Album
                  </Heading>
                  <Text fontSize="sm" color="gray.600" mb={4}>
                    Beautiful curated memories
                  </Text>
                  <Button
                    as={RouterLink}
                    to={`/portal/${weddingId}/album`}
                    colorScheme="purple"
                    variant="outline"
                    size="sm"
                    width="full"
                  >
                    View Album
                  </Button>
                </CardBody>
              </Card>
            </SimpleGrid>
          </CardBody>
        </Card>

        {/* Recent Photos Preview */}
        {portalData.recentPhotos.length > 0 && (
          <Card>
            <CardBody>
              <Flex align="center" mb={6}>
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
                >
                  View All Photos
                </Button>
              </Flex>

              <SimpleGrid
                columns={{ base: 3, sm: 4, md: 6 }}
                spacing={{ base: 2, md: 4 }}
              >
                {portalData.recentPhotos.map((photo) => (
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
        )}

        {/* Footer */}
        <Box textAlign="center" py={8}>
          <Divider mb={6} />
          <VStack spacing={3}>
            <Text fontSize="sm" color="gray.600">
              Thank you for celebrating with{" "}
              <Text as="span" fontWeight="600" color="brand.600">
                {wedding.bride && wedding.groom
                  ? `${wedding.bride} & ${wedding.groom}`
                  : "us"}
              </Text>
            </Text>
            <Text fontSize="xs" color="gray.500">
              Guest portal powered by{" "}
              <Text as="span" fontWeight="600" color="gold.500">
                Kamba Weddings
              </Text>{" "}
              &{" "}
              <Text as="span" fontWeight="600" color="brand.500">
                Appfusion Studio
              </Text>
            </Text>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
}
