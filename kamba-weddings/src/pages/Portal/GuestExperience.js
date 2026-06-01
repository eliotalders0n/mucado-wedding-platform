import {
  Box,
  Container,
  Text,
  VStack,
  Card,
  CardBody,
  Skeleton,
  SkeletonText,
  Alert,
  AlertIcon,
  SimpleGrid,
} from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getWedding,
  getPhotos,
  getTimelineEvents,
  getGuests,
} from "../../firebase/firestore";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import { getStorage, ref, getDownloadURL } from "firebase/storage";
import {
  getDaysUntilWedding,
  getNextTimelineEvent,
  loadRecentPhotosWithUrls,
} from "../../utils/weddingUtils";
import WelcomeHeader from "../../components/Portal/GuestExperience/WelcomeHeader";
import WelcomeMessage from "../../components/Portal/GuestExperience/WelcomeMessage";
import NextEventCard from "../../components/Portal/GuestExperience/NextEventCard";
import QuickActionsGrid from "../../components/Portal/GuestExperience/QuickActionsGrid";
import RecentPhotosPreview from "../../components/Portal/GuestExperience/RecentPhotosPreview";
import PortalFooter from "../../components/Portal/GuestExperience/PortalFooter";
import { getEventDate } from "../../data/eventTypes";

/**
 * Main Guest Experience page component
 * Displays event information, timeline, photos, and quick actions
 */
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
        console.error("Error loading event:", error);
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
        const storage = getStorage();
        const photosWithUrls = await loadRecentPhotosWithUrls(
          photos,
          getDownloadURL,
          ref,
          storage,
          6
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

  // Loading state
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

  // Error state - event not found
  if (!wedding) {
    return (
      <Container maxW="7xl" py={{ base: 4, md: 8 }} px={{ base: 2, md: 4 }}>
        <VStack spacing={{ base: 6, md: 8 }} align="center">
          <Alert status="error">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Event Not Found</Text>
              <Text fontSize="sm">
                The event you're looking for doesn't exist or has been
                removed.
              </Text>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  // Calculate derived data
  const daysUntil = getDaysUntilWedding(getEventDate(wedding));
  const nextEvent = getNextTimelineEvent(portalData.timelineEvents);
  const totalPhotos = portalData.photos.length;

  return (
    <Container maxW="7xl" py={{ base: 4, md: 8 }} px={{ base: 2, md: 4 }}>
      <VStack spacing={{ base: 6, md: 8 }} align="stretch">
        {/* Welcome Header */}
        <WelcomeHeader wedding={wedding} guest={guest} daysUntil={daysUntil} />

        {/* Custom Welcome Message */}
        <WelcomeMessage message={wedding.portalMessage} />

        {/* Next Event */}
        <NextEventCard event={nextEvent} weddingId={weddingId} />

        {/* Quick Actions */}
        <QuickActionsGrid weddingId={weddingId} totalPhotos={totalPhotos} />

        {/* Recent Photos Preview */}
        <RecentPhotosPreview
          recentPhotos={portalData.recentPhotos}
          weddingId={weddingId}
        />

        {/* Footer */}
        <PortalFooter wedding={wedding} />
      </VStack>
    </Container>
  );
}
