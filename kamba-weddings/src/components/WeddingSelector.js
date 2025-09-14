import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Input,
  FormControl,
  FormLabel,
  Textarea,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Badge,
  useToast,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
} from '@chakra-ui/react';
import { AddIcon, ChevronDownIcon, CalendarIcon } from '@chakra-ui/icons';
import { useWedding } from '../contexts/WeddingContext';

export default function WeddingSelector() {
  const { currentWedding, userWeddings, createNewWedding, switchWedding, loading } = useWedding();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [newWeddingData, setNewWeddingData] = useState({
    title: '',
    partnerNames: '',
    date: '',
    venue: '',
    totalBudget: 50000,
    description: '',
    status: 'planning'
  });
  const [isCreating, setIsCreating] = useState(false);
  const toast = useToast();

  const handleCreateWedding = async () => {
    if (!newWeddingData.title.trim()) {
      toast({
        title: 'Wedding title required',
        description: 'Please enter a title for your wedding',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsCreating(true);
      await createNewWedding(newWeddingData);

      // Reset form
      setNewWeddingData({
        title: '',
        partnerNames: '',
        date: '',
        venue: '',
        totalBudget: 50000,
        description: '',
        status: 'planning'
      });

      onClose();
      toast({
        title: 'Wedding created!',
        description: 'Your new wedding has been created successfully',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error creating wedding:', error);
      toast({
        title: 'Error creating wedding',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsCreating(false);
    }
  };

  const handleSwitchWedding = async (weddingId) => {
    try {
      await switchWedding(weddingId);
      toast({
        title: 'Wedding switched',
        description: 'You are now managing a different wedding',
        status: 'success',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error switching wedding:', error);
      toast({
        title: 'Error switching wedding',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (loading) {
    return (
      <Container maxW="6xl" py={8}>
        <Text>Loading your weddings...</Text>
      </Container>
    );
  }

  // If user has no weddings, show create wedding interface
  if (!userWeddings || userWeddings.length === 0) {
    return (
      <Container maxW="4xl" py={16}>
        <VStack spacing={8} textAlign="center">
          <Box>
            <Heading size="xl" color="brand.500" mb={4}>
              Welcome to Kamba Weddings!
            </Heading>
            <Text color="gray.600" fontSize="lg" mb={6}>
              Start planning your dream wedding by creating your first wedding event
            </Text>
          </Box>

          <Card maxW="md" w="full">
            <CardBody textAlign="center" py={12}>
              <CalendarIcon boxSize={16} color="gold.500" mb={6} />
              <Heading size="md" mb={4}>
                Create Your First Wedding
              </Heading>
              <Text color="gray.600" mb={6}>
                Set up your wedding details and start planning with our comprehensive tools
              </Text>
              <Button
                leftIcon={<AddIcon />}
                colorScheme="gold"
                size="lg"
                onClick={onOpen}>
                Create Wedding Event
              </Button>
            </CardBody>
          </Card>

          <Text fontSize="sm" color="gray.500">
            You can create multiple wedding events and switch between them anytime
          </Text>
        </VStack>

        {/* Create Wedding Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Create New Wedding</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Wedding Title</FormLabel>
                  <Input
                    placeholder="e.g., Sarah & John's Wedding"
                    value={newWeddingData.title}
                    onChange={(e) => setNewWeddingData({ ...newWeddingData, title: e.target.value })}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Partner Names</FormLabel>
                  <Input
                    placeholder="e.g., Sarah Johnson & John Smith"
                    value={newWeddingData.partnerNames}
                    onChange={(e) => setNewWeddingData({ ...newWeddingData, partnerNames: e.target.value })}
                  />
                </FormControl>

                <HStack w="full" spacing={4}>
                  <FormControl>
                    <FormLabel>Wedding Date</FormLabel>
                    <Input
                      type="date"
                      value={newWeddingData.date}
                      onChange={(e) => setNewWeddingData({ ...newWeddingData, date: e.target.value })}
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>Total Budget (K)</FormLabel>
                    <NumberInput
                      value={newWeddingData.totalBudget}
                      min={0}
                      onChange={(valueString) => setNewWeddingData({
                        ...newWeddingData,
                        totalBudget: parseInt(valueString) || 0
                      })}>
                      <NumberInputField placeholder="50000" />
                      <NumberInputStepper>
                        <NumberIncrementStepper />
                        <NumberDecrementStepper />
                      </NumberInputStepper>
                    </NumberInput>
                  </FormControl>
                </HStack>

                <FormControl>
                  <FormLabel>Venue (Optional)</FormLabel>
                  <Input
                    placeholder="Wedding venue location"
                    value={newWeddingData.venue}
                    onChange={(e) => setNewWeddingData({ ...newWeddingData, venue: e.target.value })}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Description (Optional)</FormLabel>
                  <Textarea
                    placeholder="Any additional details about your wedding..."
                    value={newWeddingData.description}
                    onChange={(e) => setNewWeddingData({ ...newWeddingData, description: e.target.value })}
                  />
                </FormControl>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="gold"
                onClick={handleCreateWedding}
                isLoading={isCreating}
                loadingText="Creating...">
                Create Wedding
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
    );
  }

  // If user has weddings, show wedding selector
  return (
    <Box mb={6}>
      <HStack justify="space-between" mb={4}>
        <Box>
          <HStack>
            <Heading size="md">
              {currentWedding?.title || 'Select a Wedding'}
            </Heading>
            {userWeddings.length > 1 && (
              <Menu>
                <MenuButton
                  as={IconButton}
                  icon={<ChevronDownIcon />}
                  variant="ghost"
                  size="sm"
                />
                <MenuList>
                  {userWeddings.map((wedding) => (
                    <MenuItem
                      key={wedding.id}
                      onClick={() => handleSwitchWedding(wedding.id)}
                      bg={currentWedding?.id === wedding.id ? 'gold.50' : undefined}>
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="600">{wedding.title}</Text>
                        <HStack>
                          <Badge size="sm" colorScheme="gold">
                            {wedding.status || 'planning'}
                          </Badge>
                          {wedding.date && (
                            <Text fontSize="xs" color="gray.500">
                              {new Date(wedding.date).toLocaleDateString()}
                            </Text>
                          )}
                        </HStack>
                      </VStack>
                    </MenuItem>
                  ))}
                </MenuList>
              </Menu>
            )}
          </HStack>
          {currentWedding && (
            <HStack mt={1} spacing={4}>
              {currentWedding.partnerNames && (
                <Text fontSize="sm" color="gray.600">
                  {currentWedding.partnerNames}
                </Text>
              )}
              {currentWedding.date && (
                <Text fontSize="sm" color="gray.600">
                  {new Date(currentWedding.date).toLocaleDateString()}
                </Text>
              )}
              {currentWedding.venue && (
                <Text fontSize="sm" color="gray.600">
                  📍 {currentWedding.venue}
                </Text>
              )}
            </HStack>
          )}
        </Box>

        <Button
          leftIcon={<AddIcon />}
          colorScheme="gold"
          variant="outline"
          size="sm"
          onClick={onOpen}>
          New Wedding
        </Button>
      </HStack>

      {/* Create Wedding Modal - Same as above */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create New Wedding</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl isRequired>
                <FormLabel>Wedding Title</FormLabel>
                <Input
                  placeholder="e.g., Sarah & John's Wedding"
                  value={newWeddingData.title}
                  onChange={(e) => setNewWeddingData({ ...newWeddingData, title: e.target.value })}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Partner Names</FormLabel>
                <Input
                  placeholder="e.g., Sarah Johnson & John Smith"
                  value={newWeddingData.partnerNames}
                  onChange={(e) => setNewWeddingData({ ...newWeddingData, partnerNames: e.target.value })}
                />
              </FormControl>

              <HStack w="full" spacing={4}>
                <FormControl>
                  <FormLabel>Wedding Date</FormLabel>
                  <Input
                    type="date"
                    value={newWeddingData.date}
                    onChange={(e) => setNewWeddingData({ ...newWeddingData, date: e.target.value })}
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Total Budget (K)</FormLabel>
                  <NumberInput
                    value={newWeddingData.totalBudget}
                    min={0}
                    onChange={(valueString) => setNewWeddingData({
                      ...newWeddingData,
                      totalBudget: parseInt(valueString) || 0
                    })}>
                    <NumberInputField placeholder="50000" />
                    <NumberInputStepper>
                      <NumberIncrementStepper />
                      <NumberDecrementStepper />
                    </NumberInputStepper>
                  </NumberInput>
                </FormControl>
              </HStack>

              <FormControl>
                <FormLabel>Venue (Optional)</FormLabel>
                <Input
                  placeholder="Wedding venue location"
                  value={newWeddingData.venue}
                  onChange={(e) => setNewWeddingData({ ...newWeddingData, venue: e.target.value })}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Description (Optional)</FormLabel>
                <Textarea
                  placeholder="Any additional details about your wedding..."
                  value={newWeddingData.description}
                  onChange={(e) => setNewWeddingData({ ...newWeddingData, description: e.target.value })}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button
              colorScheme="gold"
              onClick={handleCreateWedding}
              isLoading={isCreating}
              loadingText="Creating...">
              Create Wedding
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}