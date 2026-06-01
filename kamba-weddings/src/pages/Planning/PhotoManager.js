import {
  Box,
  Container,
  Heading,
  VStack,
  Card,
  CardBody,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  HStack,
  Alert,
  AlertIcon,
  useToast,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  IconButton,
  Badge,
  Flex,
  Spacer,
  Icon,
  SimpleGrid,
  Image,
  AspectRatio,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Skeleton,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useWedding } from '../../contexts/WeddingContext';
import { getPhotos, updatePhoto, deletePhoto } from '../../firebase/firestore';
import { getStorage, ref, getDownloadURL, deleteObject } from 'firebase/storage';
import { AddIcon, DeleteIcon, DownloadIcon, ViewIcon, ChevronDownIcon } from '@chakra-ui/icons';
import { normalizeEventType } from '../../data/eventTypes';

const weddingPhotoCategories = [
  { key: 'engagement', label: 'Engagement', color: 'brand' },
  { key: 'chilanga_mulilo', label: 'Chilanga Mulilo', color: 'gold' },
  { key: 'reception', label: 'Reception', color: 'elegant' },
  { key: 'final_day', label: 'Final Day', color: 'purple' },
  { key: 'other', label: 'Other Moments', color: 'gray' }
];

const eventPhotoCategories = [
  { key: 'highlights', label: 'Highlights', color: 'brand' },
  { key: 'venue_decor', label: 'Venue & Decor', color: 'gold' },
  { key: 'program', label: 'Program', color: 'elegant' },
  { key: 'guest_moments', label: 'Guest Moments', color: 'purple' },
  { key: 'other', label: 'Other Moments', color: 'gray' }
];

export default function PhotoManager() {
  const { currentWedding } = useWedding();
  const [photos, setPhotos] = useState({});
  const [photoUrls, setPhotoUrls] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const categories =
    normalizeEventType(currentWedding?.eventType) === 'wedding'
      ? weddingPhotoCategories
      : eventPhotoCategories;

  useEffect(() => {
    if (!currentWedding) return;

    loadPhotos();
  }, [currentWedding]);

  const loadPhotos = async () => {
    if (!currentWedding) return;

    try {
      setLoading(true);
      const allPhotos = await getPhotos(currentWedding.id);

      // Group photos by category
      const photosByCategory = {};
      const urls = {};

      categories.forEach(cat => {
        photosByCategory[cat.key] = allPhotos.filter(photo =>
          photo.category === cat.key || (!photo.category && cat.key === 'other')
        );
      });

      // Load URLs for photos
      await Promise.all(
        allPhotos.map(async (photo) => {
          if (photo.storagePath) {
            try {
              const storage = getStorage();
              const url = await getDownloadURL(ref(storage, photo.storagePath));
              urls[photo.id] = url;
            } catch (error) {
              console.error('Error loading photo URL:', error);
            }
          }
        })
      );

      setPhotos(photosByCategory);
      setPhotoUrls(urls);
    } catch (error) {
      console.error('Error loading photos:', error);
      toast({
        title: 'Error loading photos',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
    onOpen();
  };

  const handleUpdatePhoto = async (photoId, updates) => {
    if (!currentWedding) return;

    try {
      await updatePhoto(currentWedding.id, photoId, updates);
      toast({
        title: 'Photo updated!',
        status: 'success',
        duration: 2000,
      });
      loadPhotos(); // Reload photos
    } catch (error) {
      console.error('Error updating photo:', error);
      toast({
        title: 'Error updating photo',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const handleDeletePhoto = async (photo) => {
    if (!currentWedding || !window.confirm('Are you sure you want to delete this photo?')) return;

    try {
      // Delete from Storage
      if (photo.storagePath) {
        const storage = getStorage();
        await deleteObject(ref(storage, photo.storagePath));
      }

      // Delete from Firestore
      await deletePhoto(currentWedding.id, photo.id);

      toast({
        title: 'Photo deleted',
        status: 'success',
        duration: 3000,
      });

      loadPhotos(); // Reload photos
      onClose(); // Close modal if open
    } catch (error) {
      console.error('Error deleting photo:', error);
      toast({
        title: 'Error deleting photo',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const handleDownloadPhoto = async (photo) => {
    if (!photoUrls[photo.id]) return;

    try {
      const response = await fetch(photoUrls[photo.id]);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = photo.fileName || `photo-${photo.id}`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error('Error downloading photo:', error);
      toast({
        title: 'Error downloading photo',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const movePhotoToCategory = async (photoId, newCategory) => {
    await handleUpdatePhoto(photoId, { category: newCategory });
  };

  const getCategoryColor = (category) => {
    return categories.find(cat => cat.key === category)?.color || 'gray';
  };

  const getPhotoStats = () => {
    const totalPhotos = Object.values(photos).reduce((total, categoryPhotos) =>
      total + categoryPhotos.length, 0
    );
    const uploaders = new Set();

    Object.values(photos).forEach(categoryPhotos => {
      categoryPhotos.forEach(photo => {
        if (photo.uploadedBy) {
          uploaders.add(photo.uploadedBy);
        }
      });
    });

    return {
      total: totalPhotos,
      uploaders: uploaders.size,
      categories: Object.keys(photos).filter(key => photos[key].length > 0).length
    };
  };

  const PhotoGrid = ({ categoryPhotos, categoryKey }) => {
    if (loading) {
      return (
        <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={4}>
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

    if (!categoryPhotos || categoryPhotos.length === 0) {
      return (
        <Alert status="info">
          <AlertIcon />
          <Text>No photos in this category yet.</Text>
        </Alert>
      );
    }

    return (
      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={4}>
        {categoryPhotos.map((photo) => {
          const imageUrl = photoUrls[photo.id];
          if (!imageUrl) {
            return (
              <Skeleton key={photo.id}>
                <AspectRatio ratio={1}>
                  <Box />
                </AspectRatio>
              </Skeleton>
            );
          }

          return (
            <AspectRatio ratio={1} key={photo.id}>
              <Box position="relative" cursor="pointer" onClick={() => handlePhotoClick(photo)}>
                <Image
                  src={imageUrl}
                  objectFit="cover"
                  rounded="md"
                  alt={photo.caption || 'Event photo'}
                  _hover={{ opacity: 0.8 }}
                />

                {photo.uploadedBy && (
                  <Badge
                    position="absolute"
                    top={2}
                    left={2}
                    colorScheme="blackAlpha"
                    variant="solid"
                    fontSize="2xs"
                  >
                    {photo.uploadedBy}
                  </Badge>
                )}

                <Menu>
                  <MenuButton
                    as={IconButton}
                    icon={<ChevronDownIcon />}
                    size="sm"
                    position="absolute"
                    top={2}
                    right={2}
                    colorScheme="blackAlpha"
                    variant="solid"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <MenuList>
                    <MenuItem icon={<ViewIcon />} onClick={() => handlePhotoClick(photo)}>
                      View Details
                    </MenuItem>
                    <MenuItem icon={<DownloadIcon />} onClick={() => handleDownloadPhoto(photo)}>
                      Download
                    </MenuItem>
                    {categories.map(cat => (
                      cat.key !== categoryKey && (
                        <MenuItem
                          key={cat.key}
                          onClick={() => movePhotoToCategory(photo.id, cat.key)}
                        >
                          Move to {cat.label}
                        </MenuItem>
                      )
                    ))}
                    <MenuItem
                      icon={<DeleteIcon />}
                      onClick={() => handleDeletePhoto(photo)}
                      color="red.500"
                    >
                      Delete
                    </MenuItem>
                  </MenuList>
                </Menu>
              </Box>
            </AspectRatio>
          );
        })}
      </SimpleGrid>
    );
  };

  if (!currentWedding) {
    return (
      <Container maxW="7xl" py={8}>
        <Alert status="warning">
          <AlertIcon />
          Please select an event to manage photos.
        </Alert>
      </Container>
    );
  }

  const stats = getPhotoStats();

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Flex align="center">
          <Box>
            <Heading size="lg" color="brand.500" mb={2}>
              Photo Gallery Manager
            </Heading>
            <Text color="gray.600">
              Manage and organize guest photos from your event
            </Text>
          </Box>
        </Flex>

        {/* Photo Stats */}
        <SimpleGrid columns={{ base: 2, md: 3 }} spacing={6}>
          <Stat>
            <StatLabel>Total Photos</StatLabel>
            <StatNumber color="brand.500">{stats.total}</StatNumber>
            <StatHelpText>Uploaded by guests</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Contributors</StatLabel>
            <StatNumber color="gold.500">{stats.uploaders}</StatNumber>
            <StatHelpText>Unique uploaders</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Categories</StatLabel>
            <StatNumber color="elegant.500">{stats.categories}</StatNumber>
            <StatHelpText>With photos</StatHelpText>
          </Stat>
        </SimpleGrid>

        {/* Photo Categories */}
        <Card>
          <CardBody>
            <Tabs variant="soft-rounded" colorScheme="gold">
              <TabList flexWrap="wrap" mb={6}>
                {categories.map((category) => {
                  const count = photos[category.key]?.length || 0;
                  return (
                    <Tab key={category.key}>
                      {category.label}
                      {count > 0 && (
                        <Badge ml={2} colorScheme={category.color} variant="subtle" fontSize="xs">
                          {count}
                        </Badge>
                      )}
                    </Tab>
                  );
                })}
              </TabList>

              <TabPanels>
                {categories.map((category) => (
                  <TabPanel key={category.key} px={0}>
                    <PhotoGrid
                      categoryPhotos={photos[category.key] || []}
                      categoryKey={category.key}
                    />
                  </TabPanel>
                ))}
              </TabPanels>
            </Tabs>
          </CardBody>
        </Card>

        {/* Photo Detail Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Photo Details</ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              {selectedPhoto && (
                <VStack spacing={4} align="stretch">
                  <AspectRatio ratio={16/9} maxH="400px">
                    <Image
                      src={photoUrls[selectedPhoto.id]}
                      objectFit="contain"
                      rounded="md"
                      alt={selectedPhoto.caption || 'Event photo'}
                    />
                  </AspectRatio>

                  <VStack align="stretch" spacing={3}>
                    <HStack>
                      <Text fontWeight="semibold" w="100px">Category:</Text>
                      <Badge colorScheme={getCategoryColor(selectedPhoto.category)}>
                        {categories.find(cat => cat.key === selectedPhoto.category)?.label || 'Other'}
                      </Badge>
                    </HStack>

                    {selectedPhoto.caption && (
                      <HStack align="start">
                        <Text fontWeight="semibold" w="100px">Caption:</Text>
                        <Text flex={1}>{selectedPhoto.caption}</Text>
                      </HStack>
                    )}

                    <HStack>
                      <Text fontWeight="semibold" w="100px">Uploaded by:</Text>
                      <Text>{selectedPhoto.uploadedBy || 'Anonymous'}</Text>
                    </HStack>

                    <HStack>
                      <Text fontWeight="semibold" w="100px">Upload date:</Text>
                      <Text>
                        {selectedPhoto.createdAt?.toDate?.()?.toLocaleDateString() ||
                         new Date(selectedPhoto.createdAt).toLocaleDateString()}
                      </Text>
                    </HStack>

                    {selectedPhoto.fileSize && (
                      <HStack>
                        <Text fontWeight="semibold" w="100px">File size:</Text>
                        <Text>{Math.round(selectedPhoto.fileSize / 1024)} KB</Text>
                      </HStack>
                    )}

                    <HStack>
                      <Text fontWeight="semibold" w="100px">Move to:</Text>
                      <Select
                        placeholder="Select category"
                        onChange={(e) => {
                          if (e.target.value) {
                            movePhotoToCategory(selectedPhoto.id, e.target.value);
                            onClose();
                          }
                        }}
                      >
                        {categories.map(cat => (
                          <option
                            key={cat.key}
                            value={cat.key}
                            disabled={cat.key === selectedPhoto.category}
                          >
                            {cat.label}
                          </option>
                        ))}
                      </Select>
                    </HStack>
                  </VStack>
                </VStack>
              )}
            </ModalBody>

            <ModalFooter>
              <Button onClick={onClose} mr={3}>
                Close
              </Button>
              <Button
                leftIcon={<DownloadIcon />}
                colorScheme="brand"
                onClick={() => handleDownloadPhoto(selectedPhoto)}
                mr={3}
              >
                Download
              </Button>
              <Button
                leftIcon={<DeleteIcon />}
                colorScheme="red"
                onClick={() => handleDeletePhoto(selectedPhoto)}
              >
                Delete
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}
