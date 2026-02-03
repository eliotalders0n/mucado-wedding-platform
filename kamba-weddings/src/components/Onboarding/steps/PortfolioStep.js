import { useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  SimpleGrid,
  Box,
  IconButton,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Divider,
  useToast,
  Icon
} from '@chakra-ui/react';
import { DeleteIcon, StarIcon } from '@chakra-ui/icons';
import { FaQuoteLeft } from 'react-icons/fa';

const PortfolioStep = ({ onNext, onSkip, onSave, canSkip }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [weddingsCompleted, setWeddingsCompleted] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const toast = useToast();

  const [newTestimonial, setNewTestimonial] = useState({
    clientName: '',
    content: '',
    rating: 5,
    weddingDate: ''
  });

  const handleAddTestimonial = () => {
    if (!newTestimonial.clientName || !newTestimonial.content) {
      toast({
        title: 'Please fill in client name and testimonial',
        status: 'warning',
        duration: 2000
      });
      return;
    }

    const testimonial = {
      id: `test_${Date.now()}`,
      clientName: newTestimonial.clientName,
      content: newTestimonial.content,
      rating: newTestimonial.rating,
      weddingDate: newTestimonial.weddingDate || null,
      isPublic: true,
      createdAt: new Date().toISOString()
    };

    setTestimonials(prev => [...prev, testimonial]);
    setNewTestimonial({
      clientName: '',
      content: '',
      rating: 5,
      weddingDate: ''
    });
  };

  const handleRemoveTestimonial = (id) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave({
        portfolio: {
          photos: [],
          testimonials,
          weddingsCompleted,
          featuredWedding: null
        }
      });
      onNext();
    } catch (error) {
      console.error('Error saving portfolio:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating) => {
    return Array(5).fill('').map((_, i) => (
      <Icon
        key={i}
        as={StarIcon}
        color={i < rating ? 'gold.500' : 'gray.300'}
        boxSize={4}
      />
    ));
  };

  return (
    <VStack spacing={6} py={6} px={4} maxH="70vh" overflowY="auto">
      <VStack spacing={2} textAlign="center">
        <Heading size="lg" color="black">
          Build Your Portfolio
        </Heading>
        <Text color="gray.600">
          Showcase your work and client testimonials
        </Text>
      </VStack>

      <VStack spacing={6} w="full" maxW="lg" align="stretch">
        {/* Weddings Completed */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Weddings Completed
          </Text>
          <FormControl maxW="200px">
            <NumberInput
              value={weddingsCompleted}
              min={0}
              onChange={(_, val) => setWeddingsCompleted(val)}
            >
              <NumberInputField />
              <NumberInputStepper>
                <NumberIncrementStepper />
                <NumberDecrementStepper />
              </NumberInputStepper>
            </NumberInput>
            <Text fontSize="sm" color="gray.500" mt={1}>
              Total weddings you've planned
            </Text>
          </FormControl>
        </Box>

        <Divider />

        {/* Testimonials */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Client Testimonials
          </Text>
          <Text fontSize="sm" color="gray.600" mb={4}>
            Add reviews from your past clients to build trust
          </Text>

          {testimonials.length > 0 && (
            <VStack spacing={3} mb={4}>
              {testimonials.map((testimonial) => (
                <Box
                  key={testimonial.id}
                  w="full"
                  p={4}
                  borderWidth="1px"
                  borderRadius="lg"
                  borderColor="gray.200"
                  position="relative"
                >
                  <IconButton
                    icon={<DeleteIcon />}
                    size="sm"
                    variant="ghost"
                    colorScheme="red"
                    position="absolute"
                    top={2}
                    right={2}
                    onClick={() => handleRemoveTestimonial(testimonial.id)}
                    aria-label="Remove testimonial"
                  />

                  <HStack mb={2}>
                    <Icon as={FaQuoteLeft} color="gold.500" boxSize={4} />
                    <Text fontWeight="semibold">{testimonial.clientName}</Text>
                  </HStack>

                  <Text fontSize="sm" color="gray.700" fontStyle="italic" mb={2}>
                    "{testimonial.content}"
                  </Text>

                  <HStack spacing={1}>
                    {renderStars(testimonial.rating)}
                  </HStack>
                </Box>
              ))}
            </VStack>
          )}

          <Box p={4} bg="gray.50" borderRadius="lg">
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
              <FormControl>
                <FormLabel fontSize="sm">Client Name</FormLabel>
                <Input
                  size="sm"
                  value={newTestimonial.clientName}
                  onChange={(e) => setNewTestimonial(p => ({ ...p, clientName: e.target.value }))}
                  placeholder="John & Jane"
                  bg="white"
                />
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm">Wedding Date</FormLabel>
                <Input
                  size="sm"
                  type="date"
                  value={newTestimonial.weddingDate}
                  onChange={(e) => setNewTestimonial(p => ({ ...p, weddingDate: e.target.value }))}
                  bg="white"
                />
              </FormControl>
            </SimpleGrid>

            <FormControl mt={3}>
              <FormLabel fontSize="sm">Testimonial</FormLabel>
              <Textarea
                size="sm"
                value={newTestimonial.content}
                onChange={(e) => setNewTestimonial(p => ({ ...p, content: e.target.value }))}
                placeholder="What the client said about your service..."
                rows={3}
                bg="white"
              />
            </FormControl>

            <FormControl mt={3}>
              <FormLabel fontSize="sm">Rating</FormLabel>
              <HStack>
                {[1, 2, 3, 4, 5].map((star) => (
                  <IconButton
                    key={star}
                    icon={<StarIcon />}
                    size="sm"
                    variant="ghost"
                    color={star <= newTestimonial.rating ? 'gold.500' : 'gray.300'}
                    onClick={() => setNewTestimonial(p => ({ ...p, rating: star }))}
                    aria-label={`${star} stars`}
                  />
                ))}
              </HStack>
            </FormControl>

            <Button
              size="sm"
              mt={3}
              onClick={handleAddTestimonial}
              bg="gold.500"
              color="white"
              _hover={{ bg: 'gold.500Hover' }}
            >
              Add Testimonial
            </Button>
          </Box>
        </Box>

        <Box p={4} bg="blue.50" borderRadius="lg">
          <Text fontSize="sm" color="blue.700">
            <strong>Tip:</strong> You can add portfolio photos later from your profile settings. Photos help clients visualize your work and increase inquiries.
          </Text>
        </Box>
      </VStack>

      <HStack spacing={4} pt={4}>
        {canSkip && (
          <Button
            variant="ghost"
            onClick={onSkip}
            color="gray.600"
          >
            Skip for now
          </Button>
        )}
        <Button
          size="lg"
          bg="gold.500"
          color="white"
          _hover={{ bg: 'gold.500Hover' }}
          onClick={handleSubmit}
          isLoading={isSubmitting}
          px={8}
        >
          Continue
        </Button>
      </HStack>
    </VStack>
  );
};

export default PortfolioStep;
