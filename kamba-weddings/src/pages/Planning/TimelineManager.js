import {
  Box,
  Container,
  Heading,
  VStack,
  Stack,
  Card,
  CardBody,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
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
  Icon,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useWedding } from '../../contexts/WeddingContext';
import {
  getTimelineEvents,
  addTimelineEvent,
  updateTimelineEvent,
  deleteTimelineEvent,
  subscribeToTimelineEvents
} from '../../firebase/firestore';
import { AddIcon, EditIcon, DeleteIcon, TimeIcon } from '@chakra-ui/icons';

export default function TimelineManager() {
  const { currentWedding } = useWedding();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '',
    location: '',
    status: 'scheduled',
    category: 'ceremony',
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const eventCategories = [
    { value: 'ceremony', label: 'Ceremony', color: 'brand' },
    { value: 'reception', label: 'Reception', color: 'gold' },
    { value: 'photos', label: 'Photos', color: 'elegant' },
    { value: 'party', label: 'Party', color: 'purple' },
    { value: 'other', label: 'Other', color: 'gray' }
  ];

  const eventStatuses = [
    { value: 'scheduled', label: 'Scheduled', color: 'blue' },
    { value: 'in_progress', label: 'In Progress', color: 'yellow' },
    { value: 'completed', label: 'Completed', color: 'green' },
    { value: 'cancelled', label: 'Cancelled', color: 'red' }
  ];

  useEffect(() => {
    if (!currentWedding) return;

    const loadEvents = async () => {
      try {
        setLoading(true);
        const timelineEvents = await getTimelineEvents(currentWedding.id);
        setEvents(timelineEvents);
      } catch (error) {
        console.error('Error loading timeline events:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();

    // Subscribe to real-time updates
    const unsubscribe = subscribeToTimelineEvents(currentWedding.id, (updatedEvents) => {
      setEvents(updatedEvents);
    });

    return () => unsubscribe();
  }, [currentWedding]);

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      time: '',
      location: '',
      status: 'scheduled',
      category: 'ceremony',
    });
    setEditingEvent(null);
  };

  const handleOpenModal = (event = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        title: event.title || '',
        description: event.description || '',
        time: formatTimeForInput(event.time) || '',
        location: event.location || '',
        status: event.status || 'scheduled',
        category: event.category || 'ceremony',
      });
    } else {
      resetForm();
    }
    onOpen();
  };

  const handleCloseModal = () => {
    resetForm();
    onClose();
  };

  const formatTimeForInput = (time) => {
    if (!time) return '';
    if (typeof time === 'string') return time;
    if (time.toDate) return time.toDate().toTimeString().slice(0, 5);
    return new Date(time).toTimeString().slice(0, 5);
  };

  const formatTimeDisplay = (time) => {
    if (!time) return '';
    if (typeof time === 'string') return time;
    if (time.toDate) return time.toDate().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return new Date(time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const handleSubmit = async () => {
    if (!currentWedding || !formData.title.trim() || !formData.time) {
      toast({
        title: 'Missing information',
        description: 'Please fill in title and time',
        status: 'warning',
        duration: 3000,
      });
      return;
    }

    try {
      const eventData = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        location: formData.location.trim(),
      };

      if (editingEvent) {
        await updateTimelineEvent(currentWedding.id, editingEvent.id, eventData);
        toast({
          title: 'Event updated!',
          status: 'success',
          duration: 3000,
        });
      } else {
        await addTimelineEvent(currentWedding.id, eventData);
        toast({
          title: 'Event added!',
          status: 'success',
          duration: 3000,
        });
      }

      handleCloseModal();
    } catch (error) {
      console.error('Error saving event:', error);
      toast({
        title: 'Error saving event',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const handleDelete = async (eventId) => {
    if (!currentWedding || !window.confirm('Are you sure you want to delete this event?')) return;

    try {
      await deleteTimelineEvent(currentWedding.id, eventId);
      toast({
        title: 'Event deleted',
        status: 'success',
        duration: 3000,
      });
    } catch (error) {
      console.error('Error deleting event:', error);
      toast({
        title: 'Error deleting event',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
      });
    }
  };

  const getCategoryColor = (category) => {
    return eventCategories.find(cat => cat.value === category)?.color || 'gray';
  };

  const getStatusColor = (status) => {
    return eventStatuses.find(stat => stat.value === status)?.color || 'gray';
  };

  const getEventStats = () => {
    const scheduled = events.filter(e => e.status === 'scheduled').length;
    const completed = events.filter(e => e.status === 'completed').length;
    const inProgress = events.filter(e => e.status === 'in_progress').length;

    return { scheduled, completed, inProgress, total: events.length };
  };

  if (!currentWedding) {
    return (
      <Container maxW="7xl" py={8}>
        <Alert status="warning">
          <AlertIcon />
          Please select a wedding to manage timeline events.
        </Alert>
      </Container>
    );
  }

  const stats = getEventStats();

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Stack
          direction={{ base: 'column', md: 'row' }}
          align={{ base: 'stretch', md: 'center' }}
          justify="space-between"
          spacing={4}
        >
          <Box minW={0}>
            <Heading size="lg" color="brand.500" mb={2}>
              Wedding Timeline Manager
            </Heading>
            <Text color="gray.600">
              Create and manage your wedding day timeline
            </Text>
          </Box>
          <Button
            leftIcon={<AddIcon />}
            colorScheme="brand"
            onClick={() => handleOpenModal()}
            w={{ base: 'full', md: 'auto' }}
          >
            Add Event
          </Button>
        </Stack>

        {/* Timeline Stats */}
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 3, md: 6 }}>
          <Card>
            <CardBody p={{ base: 3, md: 5 }}>
              <Stat>
                <StatLabel fontSize={{ base: 'xs', md: 'sm' }}>
                  Total Events
                </StatLabel>
                <StatNumber color="brand.500" fontSize={{ base: '2xl', md: '3xl' }}>
                  {stats.total}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody p={{ base: 3, md: 5 }}>
              <Stat>
                <StatLabel fontSize={{ base: 'xs', md: 'sm' }}>
                  Scheduled
                </StatLabel>
                <StatNumber color="blue.500" fontSize={{ base: '2xl', md: '3xl' }}>
                  {stats.scheduled}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody p={{ base: 3, md: 5 }}>
              <Stat>
                <StatLabel fontSize={{ base: 'xs', md: 'sm' }}>
                  In Progress
                </StatLabel>
                <StatNumber color="yellow.500" fontSize={{ base: '2xl', md: '3xl' }}>
                  {stats.inProgress}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
          <Card>
            <CardBody p={{ base: 3, md: 5 }}>
              <Stat>
                <StatLabel fontSize={{ base: 'xs', md: 'sm' }}>
                  Completed
                </StatLabel>
                <StatNumber color="green.500" fontSize={{ base: '2xl', md: '3xl' }}>
                  {stats.completed}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Timeline Events */}
        {loading ? (
          <Card>
            <CardBody>
              <Text textAlign="center">Loading timeline events...</Text>
            </CardBody>
          </Card>
        ) : events.length === 0 ? (
          <Card>
            <CardBody textAlign="center" py={12}>
              <Icon as={TimeIcon} boxSize={12} color="gray.400" mb={4} />
              <Heading size="md" color="gray.500" mb={2}>
                No timeline events yet
              </Heading>
              <Text color="gray.600" mb={4}>
                Create your first timeline event to get started
              </Text>
              <Button
                leftIcon={<AddIcon />}
                colorScheme="brand"
                onClick={() => handleOpenModal()}
              >
                Add First Event
              </Button>
            </CardBody>
          </Card>
        ) : (
          <VStack spacing={4} align="stretch">
            {events.map((event, index) => (
              <Card key={event.id} variant="outline">
                <CardBody>
                  <Flex align="start">
                    <VStack align="start" flex={1} spacing={2}>
                      <HStack>
                        <Badge colorScheme={getCategoryColor(event.category)} variant="subtle">
                          {eventCategories.find(cat => cat.value === event.category)?.label || event.category}
                        </Badge>
                        <Badge colorScheme={getStatusColor(event.status)} variant="solid">
                          {eventStatuses.find(stat => stat.value === event.status)?.label || event.status}
                        </Badge>
                        <Text fontWeight="bold" color="brand.600">
                          {formatTimeDisplay(event.time)}
                        </Text>
                      </HStack>

                      <Heading size="md" color="gray.800">
                        {event.title}
                      </Heading>

                      {event.description && (
                        <Text color="gray.600">
                          {event.description}
                        </Text>
                      )}

                      {event.location && (
                        <Text fontSize="sm" color="gray.500">
                          📍 {event.location}
                        </Text>
                      )}
                    </VStack>

                    <HStack spacing={2}>
                      <IconButton
                        icon={<EditIcon />}
                        size="sm"
                        onClick={() => handleOpenModal(event)}
                        aria-label="Edit event"
                      />
                      <IconButton
                        icon={<DeleteIcon />}
                        size="sm"
                        colorScheme="red"
                        variant="ghost"
                        onClick={() => handleDelete(event.id)}
                        aria-label="Delete event"
                      />
                    </HStack>
                  </Flex>
                </CardBody>
              </Card>
            ))}
          </VStack>
        )}

        {/* Add/Edit Event Modal */}
        <Modal isOpen={isOpen} onClose={handleCloseModal} size="lg">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>
              {editingEvent ? 'Edit Timeline Event' : 'Add Timeline Event'}
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody pb={6}>
              <VStack spacing={4} align="stretch">
                <FormControl isRequired>
                  <FormLabel>Event Title</FormLabel>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Ceremony, First Dance, Dinner"
                  />
                </FormControl>

                <HStack spacing={4}>
                  <FormControl isRequired>
                    <FormLabel>Time</FormLabel>
                    <Input
                      type="time"
                      value={formData.time}
                      onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>Category</FormLabel>
                    <Select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    >
                      {eventCategories.map(category => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                </HStack>

                <FormControl>
                  <FormLabel>Location</FormLabel>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="e.g., Main Garden, Reception Hall"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Description</FormLabel>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Additional details about this event..."
                    rows={3}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Status</FormLabel>
                  <Select
                    value={formData.status}
                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                  >
                    {eventStatuses.map(status => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button onClick={handleCloseModal} mr={3}>
                Cancel
              </Button>
              <Button colorScheme="brand" onClick={handleSubmit}>
                {editingEvent ? 'Update Event' : 'Add Event'}
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}
