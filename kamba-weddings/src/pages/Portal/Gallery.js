import { useState, useEffect } from 'react';
import { Box, Heading, SimpleGrid, Image, Tabs, TabList, Tab, TabPanels, TabPanel, AspectRatio, Skeleton, Alert, AlertIcon, Text, Badge } from '@chakra-ui/react';
import { useParams } from 'react-router-dom';
import { getStorage, ref, getDownloadURL } from 'firebase/storage';
import { getPhotos } from '../../firebase/firestore';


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

const AlbumGrid = ({ photos, loading }) => {
    const [imageUrls, setImageUrls] = useState({});
    const [urlLoading, setUrlLoading] = useState(true);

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

    if (loading || urlLoading) {
        return (
            <SimpleGrid columns={{ base: 2, sm: 3, md: 3, lg: 4 }} spacing={{ base: 3, md: 4 }}>
                {[...Array(8)].map((_, i) => (
                    <Skeleton key={i}>
                        <AspectRatio ratio={1}>
                            <Box />
                        </AspectRatio>
                    </Skeleton>
                ))}
            </SimpleGrid>
        );
    }

    if (!photos || photos.length === 0) {
        return (
            <Alert status="info">
                <AlertIcon />
                <Text>No photos in this category yet. Be the first to upload some memories!</Text>
            </Alert>
        );
    }

    return (
        <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={4}>
            {photos.map((photo) => {
                const imageUrl = imageUrls[photo.id];
                if (!imageUrl) return null;

                return (
                    <AspectRatio ratio={1} key={photo.id}>
                        <Box position="relative">
                            <Image
                                src={imageUrl}
                                objectFit="cover"
                                rounded="md"
                                alt={photo.caption || 'Wedding photo'}
                            />
                            {photo.caption && (
                                <Box
                                    position="absolute"
                                    bottom={0}
                                    left={0}
                                    right={0}
                                    bg="blackAlpha.700"
                                    color="white"
                                    p={2}
                                    fontSize="xs"
                                    borderBottomRadius="md"
                                >
                                    {photo.caption}
                                </Box>
                            )}
                            {photo.uploadedBy && (
                                <Badge
                                    position="absolute"
                                    top={2}
                                    right={2}
                                    colorScheme="brand"
                                    variant="solid"
                                    fontSize="2xs"
                                >
                                    by {photo.uploadedBy}
                                </Badge>
                            )}
                        </Box>
                    </AspectRatio>
                );
            })}
        </SimpleGrid>
    );
};

export default function Gallery() {
  const { weddingId } = useParams();
  const [photos, setPhotos] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    { key: 'engagement', label: 'Engagement' },
    { key: 'chilanga_mulilo', label: 'Chilanga Mulilo' },
    { key: 'reception', label: 'Reception' },
    { key: 'final_day', label: 'Final Day' },
    { key: 'other', label: 'Other Moments' }
  ];

  useEffect(() => {
    const loadPhotos = async () => {
      if (!weddingId) return;

      try {
        setLoading(true);
        const allPhotos = await getPhotos(weddingId);

        // Group photos by category
        const photosByCategory = {};
        categories.forEach(cat => {
          photosByCategory[cat.key] = allPhotos.filter(photo =>
            photo.category === cat.key || (!photo.category && cat.key === 'other')
          );
        });

        setPhotos(photosByCategory);
        setError(null);
      } catch (err) {
        console.error('Error loading photos:', err);
        setError('Failed to load photos');
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, [weddingId]);

  if (error) {
    return (
      <Box>
        <Heading mb={6}>Wedding Gallery</Heading>
        <Alert status="error">
          <AlertIcon />
          {error}
        </Alert>
      </Box>
    );
  }

  const getTotalPhotos = () => {
    return Object.values(photos).reduce((total, categoryPhotos) => total + categoryPhotos.length, 0);
  };

  return (
    <Box px={{ base: 2, md: 4 }}>
      <Box mb={{ base: 4, md: 6 }}>
        <Heading size={{ base: 'lg', md: 'xl' }}>Wedding Gallery</Heading>
        {!loading && (
          <Text color="gray.600" mt={2} fontSize={{ base: 'sm', md: 'md' }}>
            {getTotalPhotos()} photos shared by guests
          </Text>
        )}
      </Box>

      <Tabs variant="soft-rounded" colorScheme="gold">
        <TabList flexWrap="wrap">
          {categories.map((category) => {
            const count = photos[category.key]?.length || 0;
            return (
              <Tab key={category.key} position="relative">
                {category.label}
                {!loading && count > 0 && (
                  <Badge ml={2} colorScheme="gold" variant="subtle" fontSize="xs">
                    {count}
                  </Badge>
                )}
              </Tab>
            );
          })}
        </TabList>

        <TabPanels>
          {categories.map((category) => (
            <TabPanel key={category.key}>
              <AlbumGrid
                photos={photos[category.key] || []}
                loading={loading}
              />
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Box>
  );
}