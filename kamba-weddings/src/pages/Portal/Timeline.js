import { Box, Heading, VStack, HStack, Text, Icon, useColorModeValue, Flex, Skeleton, SkeletonText, Alert, AlertIcon } from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getTimelineEvents, subscribeToTimelineEvents } from '../../firebase/firestore';


const TimelineItem = ({ event, isLast }) => {
  const lineBg = useColorModeValue('gray.200', 'gray.700');
  return (
    <HStack align="start" spacing={{ base: 4, md: 8 }}>
      <VStack minH={isLast ? 'auto' : '120px'}>
        <Icon as={event.icon || CheckCircleIcon} color={event.color} boxSize={8} />
        {!isLast && <Box w="2px" flex={1} bg={lineBg} />}
      </VStack>
      <Box pb={isLast ? 0 : { base: 8, md: 12 }} flex={1}>
        <Text fontWeight="bold" color={event.color} fontSize="lg">{event.time}</Text>
        <Heading size="md" mt={2} color="gray.800">{event.title}</Heading>
        <Text color="gray.600" mt={2}>{event.description}</Text>
        {event.location && (
          <Text fontSize="sm" color="gray.500" mt={1}>
            📍 {event.location}
          </Text>
        )}
        {event.status === 'completed' && (
          <Text fontSize="xs" color="green.600" fontWeight="bold" mt={2}>
            ✅ Completed
          </Text>
        )}
      </Box>
    </HStack>
  );
};

export default function Timeline() {
  const { weddingId } = useParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!weddingId) return;

    const loadTimelineEvents = async () => {
      try {
        setLoading(true);
        const timelineEvents = await getTimelineEvents(weddingId);
        setEvents(timelineEvents);
        setError(null);
      } catch (err) {
        console.error('Error loading timeline events:', err);
        setError('Failed to load timeline events');
      } finally {
        setLoading(false);
      }
    };

    loadTimelineEvents();

    // Subscribe to real-time updates
    const unsubscribe = subscribeToTimelineEvents(weddingId, (updatedEvents) => {
      setEvents(updatedEvents);
    });

    return () => unsubscribe();
  }, [weddingId]);

  const formatTime = (time) => {
    if (!time) return '';
    if (typeof time === 'string') return time;
    if (time.toDate) return time.toDate().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return new Date(time).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  if (loading) {
    return (
      <Box>
        <Skeleton height="32px" mb={8} width="200px" />
        <VStack align="stretch" spacing={4}>
          {[...Array(4)].map((_, i) => (
            <HStack key={i} align="start" spacing={8}>
              <Skeleton boxSize={8} borderRadius="full" />
              <Box flex={1}>
                <Skeleton height="20px" width="80px" mb={2} />
                <Skeleton height="24px" width="200px" mb={2} />
                <SkeletonText noOfLines={2} spacing={2} />
              </Box>
            </HStack>
          ))}
        </VStack>
      </Box>
    );
  }

  if (error) {
    return (
      <Box>
        <Heading mb={{ base: 6, md: 8 }} size={{ base: 'lg', md: 'xl' }}>Wedding Timeline</Heading>
        <Alert status="error">
          <AlertIcon />
          {error}
        </Alert>
      </Box>
    );
  }

  if (events.length === 0) {
    return (
      <Box>
        <Heading mb={{ base: 6, md: 8 }} size={{ base: 'lg', md: 'xl' }}>Wedding Timeline</Heading>
        <Alert status="info">
          <AlertIcon />
          No timeline events have been added yet. Check back later for updates!
        </Alert>
      </Box>
    );
  }

  return (
    <Box px={{ base: 2, md: 4 }}>
      <Heading mb={{ base: 6, md: 8 }} size={{ base: 'lg', md: 'xl' }}>Wedding Timeline</Heading>
      <VStack align="stretch" spacing={{ base: 2, md: 0 }}>
        {events.map((event, index) => {
          const eventWithFormatting = {
            ...event,
            time: formatTime(event.time),
            icon: CheckCircleIcon,
            color: event.status === 'completed' ? 'green.500' : (index % 2 === 0 ? 'brand.500' : 'gold.500')
          };
          return (
            <TimelineItem
              key={event.id || index}
              event={eventWithFormatting}
              isLast={index === events.length - 1}
            />
          );
        })}
      </VStack>
    </Box>
  );
}