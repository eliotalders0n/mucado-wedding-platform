import { useState, useEffect } from "react";
import {
  Box,
  Text,
  Alert,
  AlertIcon,
  VStack,
  Container,
  Heading,
  IconButton,
} from "@chakra-ui/react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { getPhotos } from "../../firebase/firestore";
import { LockIcon, AddIcon } from "@chakra-ui/icons";
import { GALLERY_CATEGORIES } from "../../utils/photoUtils";
import GalleryHeader from "../../components/Portal/Gallery/GalleryHeader";
import CategoryTabs from "../../components/Portal/Gallery/CategoryTabs";

/**
 * Main Gallery page component for the wedding portal
 * Displays photos organized by category with permission controls
 */
export default function Gallery() {
  const { weddingId } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [weddingSettings, setWeddingSettings] = useState(null);
  const [loadingSettings, setLoadingSettings] = useState(true);

  // Load wedding settings (portal permissions)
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

  // Load and categorize photos
  useEffect(() => {
    const loadPhotos = async () => {
      if (!weddingId) return;

      try {
        setLoading(true);
        const allPhotos = await getPhotos(weddingId);

        // Group photos by category and add 'all' category
        const photosByCategory = { all: allPhotos };
        GALLERY_CATEGORIES.slice(1).forEach((cat) => {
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

  // Error state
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

  // Loading state
  if (loadingSettings) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={4}>
          <Text>Loading...</Text>
        </VStack>
      </Container>
    );
  }

  // Permission check - Photo viewing disabled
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
      {/* Header with photo count */}
      <GalleryHeader totalPhotos={getTotalPhotos()} loading={loading} />

      {/* Category tabs with photo grids */}
      <CategoryTabs photos={photos} loading={loading} />

      {/* Floating camera button - navigates to uploads page */}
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
