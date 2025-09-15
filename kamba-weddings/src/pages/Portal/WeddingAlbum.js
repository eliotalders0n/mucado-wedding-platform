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
  HStack,
  Icon,
  Skeleton,
  SkeletonText,
  Alert,
  AlertIcon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from '@chakra-ui/react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { DownloadIcon, StarIcon, EmailIcon, LockIcon } from '@chakra-ui/icons';
import { getWedding, getPhotos, getThankYouNotes, getGuests } from '../../firebase/firestore';

export default function WeddingAlbum() {
  const { weddingId } = useParams();
  const [wedding, setWedding] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [thankYouNotes, setThankYouNotes] = useState([]);
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAlbumData = async () => {
      try {
        setLoading(true);
        const [weddingData, photosData, notesData, guestsData] = await Promise.all([
          getWedding(weddingId),
          getPhotos(weddingId),
          getThankYouNotes(weddingId),
          getGuests(weddingId)
        ]);

        setWedding(weddingData);

        // Check if photo viewing is allowed
        if (weddingData && weddingData.allowPhotoViewing !== false) {
          setPhotos(photosData);
        } else {
          setPhotos([]);
        }

        setThankYouNotes(notesData);
        setGuests(guestsData);
        setError(null);
      } catch (err) {
        console.error('Error loading album data:', err);
        setError('Failed to load wedding album data');
      } finally {
        setLoading(false);
      }
    };

    if (weddingId) {
      loadAlbumData();
    }
  }, [weddingId]);

  const formatWeddingDate = (date) => {
    if (!date) return 'Date TBD';
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPhotosByCategory = () => {
    const categories = {};
    photos.forEach(photo => {
      const category = photo.category || 'other';
      if (!categories[category]) {
        categories[category] = [];
      }
      categories[category].push(photo);
    });
    return categories;
  };

  const handleDownloadAlbum = () => {
    // This would typically generate a PDF or ZIP file
    alert('Album download feature coming soon!');
  };

  if (loading) {
    return (
      <Container maxW="6xl" py={8}>
        <VStack spacing={8} align="stretch">
          <Box textAlign="center">
            <Skeleton height="40px" mb={2} />
            <SkeletonText mt={4} noOfLines={3} spacing={4} />
          </Box>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
            {[...Array(3)].map((_, i) => (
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

  if (error || !wedding) {
    return (
      <Container maxW="6xl" py={8}>
        <VStack spacing={8} align="center">
          <Alert status="error">
            <AlertIcon />
            {error || 'Wedding album not found'}
          </Alert>
        </VStack>
      </Container>
    );
  }

  if (wedding && wedding.allowPhotoViewing === false) {
    return (
      <Container maxW="md" py={8}>
        <VStack spacing={6} textAlign="center">
          <LockIcon boxSize={16} color="gray.400" />
          <Heading size="lg" color="gray.600">
            Wedding Album Access Disabled
          </Heading>
          <Text color="gray.500" maxW="400px" lineHeight="1.6">
            Access to the wedding album has been disabled for this portal. Please contact the couple if you believe this is an error.
          </Text>
          <Alert status="info" borderRadius="xl">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Alternative Options</Text>
              <Text fontSize="sm">
                You can still view the timeline and guest experience for other wedding information.
              </Text>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  const photoCategories = getPhotosByCategory();
  const totalPhotos = photos.length;
  const confirmedGuests = guests.filter(g => g.rsvpStatus === 'attending').length;

  return (
    <Container maxW="6xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box textAlign="center">
          <Heading size="lg" color="brand.500" mb={2}>
            {wedding.bride && wedding.groom
              ? `${wedding.bride} & ${wedding.groom}'s Wedding Memories`
              : `${wedding.title || 'Wedding'} Memories`
            }
          </Heading>
          <Text color="gray.600" mb={2}>
            {formatWeddingDate(wedding.date)}
          </Text>
          {wedding.venue && (
            <Text color="gray.500" fontSize="sm" mb={4}>
              {wedding.venue}
            </Text>
          )}
          <HStack justify="center" spacing={8}>
            <Stat textAlign="center">
              <StatNumber color="brand.500">{totalPhotos}</StatNumber>
              <StatLabel>Photos Shared</StatLabel>
            </Stat>
            <Stat textAlign="center">
              <StatNumber color="gold.500">{Object.keys(photoCategories).length}</StatNumber>
              <StatLabel>Photo Albums</StatLabel>
            </Stat>
            <Stat textAlign="center">
              <StatNumber color="elegant.500">{confirmedGuests}</StatNumber>
              <StatLabel>Guests Attended</StatLabel>
            </Stat>
          </HStack>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
          <Card variant="outline">
            <CardBody textAlign="center">
              <Icon as={StarIcon} boxSize={8} color="brand.500" mb={4} />
              <Heading size="md" mb={2}>
                Photo Collages
              </Heading>
              <Text fontSize="sm" color="gray.600" mb={4}>
                Beautiful wedding photo collections
              </Text>
              <Button as={RouterLink} to={`/portal/${weddingId}/gallery`} colorScheme="brand" variant="outline" size="sm">
                View Gallery ({totalPhotos} photos)
              </Button>
            </CardBody>
          </Card>

          <Card variant="outline">
            <CardBody textAlign="center">
              <Icon as={DownloadIcon} boxSize={8} color="gold.500" mb={4} />
              <Heading size="md" mb={2}>
                Download Album
              </Heading>
              <Text fontSize="sm" color="gray.600" mb={4}>
                Get your complete wedding album
              </Text>
              <Button colorScheme="gold" variant="outline" size="sm" onClick={handleDownloadAlbum}>
                Download Album
              </Button>
            </CardBody>
          </Card>

          <Card variant="outline">
            <CardBody textAlign="center">
              <Icon as={EmailIcon} boxSize={8} color="elegant.500" mb={4} />
              <Heading size="md" mb={2}>
                Thank You Notes
              </Heading>
              <Text fontSize="sm" color="gray.600" mb={4}>
                Generated thank you messages
              </Text>
              <Button colorScheme="elegant" variant="outline" size="sm" isDisabled={thankYouNotes.length === 0}>
                View Notes ({thankYouNotes.length})
              </Button>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Album Preview */}
        <Card>
          <CardBody>
            <Heading size="md" mb={4} color="gray.700">
              Album Preview
            </Heading>
            {totalPhotos > 0 ? (
              <Box>
                <Text color="gray.600" mb={4}>
                  Your wedding memories have been organized into beautiful collections:
                </Text>
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
                  {Object.entries(photoCategories).map(([category, categoryPhotos]) => (
                    <Box key={category} textAlign="center">
                      <Badge colorScheme="gold" variant="subtle" mb={2}>
                        {category.replace('_', ' ').toUpperCase()}
                      </Badge>
                      <Text fontSize="lg" fontWeight="bold" color="brand.500">
                        {categoryPhotos.length}
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        photo{categoryPhotos.length !== 1 ? 's' : ''}
                      </Text>
                    </Box>
                  ))}
                </SimpleGrid>
              </Box>
            ) : (
              <Alert status="info">
                <AlertIcon />
                <Box>
                  <Text fontWeight="semibold">No photos uploaded yet</Text>
                  <Text fontSize="sm">Guest photos will appear here once they start uploading memories from your special day.</Text>
                </Box>
              </Alert>
            )}
          </CardBody>
        </Card>

        {/* Thank You Notes Preview */}
        {thankYouNotes.length > 0 && (
          <Card>
            <CardBody>
              <Heading size="md" mb={4} color="gray.700">
                Thank You Messages
              </Heading>
              <Text color="gray.600" mb={4}>
                {thankYouNotes.length} personalized thank you message{thankYouNotes.length !== 1 ? 's' : ''} ready for your guests
              </Text>
              <Button size="sm" variant="outline" colorScheme="elegant">
                Preview Messages
              </Button>
            </CardBody>
          </Card>
        )}

        <Box bg="brand.50" p={6} rounded="lg" textAlign="center">
          <Text fontSize="sm" color="gray.600">
            Your wedding memories are curated and delivered by the{' '}
            <Text as="span" fontWeight="600" color="brand.500">
              Kamba Weddings
            </Text>{' '}
            team, powered by{' '}
            <Text as="span" fontWeight="600" color="gold.500">
              Appfusion Studio
            </Text>
          </Text>
          {wedding.date && new Date(wedding.date) > new Date() && (
            <Badge colorScheme="gold" mt={2}>
              Album will be finalized after the wedding day
            </Badge>
          )}
        </Box>
      </VStack>
    </Container>
  );
}