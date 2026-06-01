import { useState } from "react";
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
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Badge,
  useToast,
  Select,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  SimpleGrid,
  Stack,
} from "@chakra-ui/react";
import { AddIcon, ChevronDownIcon, CalendarIcon } from "@chakra-ui/icons";
import { MdLocationOn } from "react-icons/md";
import { useWedding } from "../contexts/WeddingContext";
import {
  DEFAULT_EVENT_TYPE_ID,
  EVENT_TYPES,
  getEventDate,
  getEventDisplayName,
  getEventHostName,
  getEventTypeConfig,
  getEventTypeLabel,
} from "../data/eventTypes";

const createInitialEventData = (eventType = DEFAULT_EVENT_TYPE_ID) => {
  const config = getEventTypeConfig(eventType);

  return {
    eventType,
    eventName: "",
    hostName: "",
    eventDate: "",
    eventTime: "",
    venue: "",
    address: "",
    totalBudget: config.defaultBudget,
    rsvpDate: "",
    rsvpContact: "",
    status: "planning",
  };
};

export default function WeddingSelector() {
  const {
    currentWedding,
    userWeddings,
    createNewWedding,
    switchWedding,
    loading,
  } = useWedding();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [newWeddingData, setNewWeddingData] = useState(createInitialEventData);
  const [isCreating, setIsCreating] = useState(false);
  const toast = useToast();
  const selectedEventConfig = getEventTypeConfig(newWeddingData.eventType);

  const handleCreateWedding = async () => {
    if (!newWeddingData.eventName.trim()) {
      toast({
        title: "Event name required",
        description: `Please enter the ${selectedEventConfig.nameLabel.toLowerCase()}.`,
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      setIsCreating(true);
      await createNewWedding(newWeddingData);

      // Reset form
      setNewWeddingData(createInitialEventData());

      onClose();
      toast({
        title: "Event created",
        description: "Your event has been created successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error creating event:", error);
      toast({
        title: "Error creating event",
        description: error.message,
        status: "error",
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
        title: "Event switched",
        description: "You are now managing a different event.",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error switching event:", error);
      toast({
        title: "Error switching event",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  if (loading) {
    return (
      <Container maxW="6xl" py={8}>
        <Text>Loading your events...</Text>
      </Container>
    );
  }

  // If user has no events, show create event interface
  if (!userWeddings || userWeddings.length === 0) {
    return (
      <Container maxW="4xl" py={16}>
        <VStack spacing={8} textAlign="center">
          <Box>
            <Heading size="xl" color="brand.500" mb={4}>
              Welcome to MUCADO!
            </Heading>
            <Text color="gray.600" fontSize="lg" mb={6}>
              Choose the event you want to plan and build from a tailored
              workspace.
            </Text>
          </Box>

          <Card maxW="md" w="full">
            <CardBody textAlign="center" py={12}>
              <CalendarIcon boxSize={16} color="gold.500" mb={6} />
              <Heading size="md" mb={4}>
                Create Your First Event
              </Heading>
              <Text color="gray.600" mb={6}>
                Start with one of MUCADO's supported event types so your tools
                match the way people actually plan.
              </Text>
              <Button
                leftIcon={<AddIcon />}
                colorScheme="gold"
                size="lg"
                onClick={onOpen}
              >
                Create Event
              </Button>
            </CardBody>
          </Card>

          <Text fontSize="sm" color="gray.500">
            You can create multiple events and switch between them anytime.
          </Text>
        </VStack>

        {/* Create Event Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Create New Event</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <FormControl>
                  <FormLabel>Event Type</FormLabel>
                  <Select
                    value={newWeddingData.eventType}
                    onChange={(e) => {
                      const nextType = e.target.value;
                      const nextConfig = getEventTypeConfig(nextType);
                      setNewWeddingData({
                        ...newWeddingData,
                        eventType: nextType,
                        totalBudget: nextConfig.defaultBudget,
                      });
                    }}
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </Select>
                  <Text fontSize="sm" color="gray.500" mt={2}>
                    {selectedEventConfig.description}
                  </Text>
                </FormControl>

                <FormControl isRequired>
                  <FormLabel>{selectedEventConfig.nameLabel}</FormLabel>
                  <Input
                    placeholder="Enter the event name"
                    value={newWeddingData.eventName}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        eventName: e.target.value,
                        hostName: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                  <FormControl>
                    <FormLabel>{selectedEventConfig.dateLabel}</FormLabel>
                    <Input
                      type="date"
                      value={newWeddingData.eventDate}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          eventDate: e.target.value,
                        })
                      }
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>{selectedEventConfig.timeLabel}</FormLabel>
                    <Input
                      type="time"
                      value={newWeddingData.eventTime}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          eventTime: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                </SimpleGrid>

                <FormControl>
                  <FormLabel>Venue</FormLabel>
                  <Input
                    placeholder="Venue or location name"
                    value={newWeddingData.venue}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        venue: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Venue Address</FormLabel>
                  <Input
                    placeholder="Full venue address"
                    value={newWeddingData.address}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        address: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Total Budget (K)</FormLabel>
                  <NumberInput
                    value={newWeddingData.totalBudget}
                    min={0}
                    onChange={(valueString) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        totalBudget: parseInt(valueString) || 0,
                      })
                    }
                  >
                    <NumberInputField placeholder="50000" />
                    <NumberInputStepper>
                      <NumberIncrementStepper />
                      <NumberDecrementStepper />
                    </NumberInputStepper>
                  </NumberInput>
                </FormControl>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                  <FormControl>
                    <FormLabel>RSVP Deadline</FormLabel>
                    <Input
                      type="date"
                      value={newWeddingData.rsvpDate}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          rsvpDate: e.target.value,
                        })
                      }
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>RSVP Contact</FormLabel>
                    <Input
                      placeholder="Phone/email for RSVPs"
                      value={newWeddingData.rsvpContact}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          rsvpContact: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                </SimpleGrid>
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
                loadingText="Creating..."
              >
                Create Event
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
      <Stack
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "stretch", md: "flex-start" }}
        spacing={{ base: 4, md: 6 }}
        mb={4}
      >
        <Box flex="1" minW={0}>
          <HStack align="center" spacing={2}>
            <Heading size="md">
              {currentWedding ? getEventDisplayName(currentWedding) : "Select an Event"}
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
                      bg={
                        currentWedding?.id === wedding.id
                          ? "gold.50"
                          : undefined
                      }
                    >
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="600">{getEventDisplayName(wedding)}</Text>
                        <HStack>
                          <Badge size="sm" colorScheme="gold">
                            {getEventTypeLabel(wedding.eventType)}
                          </Badge>
                          {getEventDate(wedding) && (
                            <Text fontSize="xs" color="gray.500">
                              {new Date(getEventDate(wedding)).toLocaleDateString()}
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
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={{ base: 2, md: 3 }} mt={3}>
              <Box>
                <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                  Type
                </Text>
                <Text fontSize="sm" color="gray.700">
                  {getEventTypeLabel(currentWedding.eventType)}
                </Text>
              </Box>
              {getEventHostName(currentWedding) && (
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                    {getEventTypeConfig(currentWedding.eventType).hostLabel}
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    {getEventHostName(currentWedding)}
                  </Text>
                </Box>
              )}
              {getEventDate(currentWedding) && (
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                    Date
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    {new Date(getEventDate(currentWedding)).toLocaleDateString()}
                  </Text>
                </Box>
              )}
              {currentWedding.venue && (
                <Box minW={0}>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                    Venue
                  </Text>
                  <HStack spacing={1} align="start">
                    <Box as={MdLocationOn} color="gray.500" mt="1px" flexShrink={0} />
                    <Text fontSize="sm" color="gray.700" noOfLines={2}>
                      {currentWedding.venue}
                    </Text>
                  </HStack>
                </Box>
              )}
            </SimpleGrid>
          )}
        </Box>

        <Button
          leftIcon={<AddIcon />}
          colorScheme="gold"
          variant="outline"
          size="sm"
          onClick={onOpen}
          alignSelf={{ base: "stretch", md: "center" }}
          w={{ base: "full", md: "auto" }}
        >
          New Event
        </Button>
      </Stack>

      {/* Create Event Modal - Same as above */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create New Event</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Event Type</FormLabel>
                <Select
                  value={newWeddingData.eventType}
                  onChange={(e) => {
                    const nextType = e.target.value;
                    const nextConfig = getEventTypeConfig(nextType);
                    setNewWeddingData({
                      ...newWeddingData,
                      eventType: nextType,
                      totalBudget: nextConfig.defaultBudget,
                    });
                  }}
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.label}
                    </option>
                  ))}
                </Select>
                <Text fontSize="sm" color="gray.500" mt={2}>
                  {selectedEventConfig.description}
                </Text>
              </FormControl>

              <FormControl isRequired>
                <FormLabel>{selectedEventConfig.nameLabel}</FormLabel>
                <Input
                  placeholder="Enter the event name"
                  value={newWeddingData.eventName}
                  onChange={(e) =>
                    setNewWeddingData({
                      ...newWeddingData,
                      eventName: e.target.value,
                      hostName: e.target.value,
                    })
                  }
                />
              </FormControl>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                <FormControl>
                  <FormLabel>{selectedEventConfig.dateLabel}</FormLabel>
                  <Input
                    type="date"
                    value={newWeddingData.eventDate}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        eventDate: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>{selectedEventConfig.timeLabel}</FormLabel>
                  <Input
                    type="time"
                    value={newWeddingData.eventTime}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        eventTime: e.target.value,
                      })
                    }
                  />
                </FormControl>
              </SimpleGrid>

              <FormControl>
                <FormLabel>Venue</FormLabel>
                <Input
                  placeholder="Venue or location name"
                  value={newWeddingData.venue}
                  onChange={(e) =>
                    setNewWeddingData({
                      ...newWeddingData,
                      venue: e.target.value,
                    })
                  }
                />
              </FormControl>

              <FormControl>
                <FormLabel>Venue Address</FormLabel>
                <Input
                  placeholder="Full venue address"
                  value={newWeddingData.address}
                  onChange={(e) =>
                    setNewWeddingData({
                      ...newWeddingData,
                      address: e.target.value,
                    })
                  }
                />
              </FormControl>

              <FormControl>
                <FormLabel>Total Budget (K)</FormLabel>
                <NumberInput
                  value={newWeddingData.totalBudget}
                  min={0}
                  onChange={(valueString) =>
                    setNewWeddingData({
                      ...newWeddingData,
                      totalBudget: parseInt(valueString) || 0,
                    })
                  }
                >
                  <NumberInputField placeholder="50000" />
                  <NumberInputStepper>
                    <NumberIncrementStepper />
                    <NumberDecrementStepper />
                  </NumberInputStepper>
                </NumberInput>
              </FormControl>

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                <FormControl>
                  <FormLabel>RSVP Deadline</FormLabel>
                  <Input
                    type="date"
                    value={newWeddingData.rsvpDate}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        rsvpDate: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>RSVP Contact</FormLabel>
                  <Input
                    placeholder="Phone/email for RSVPs"
                    value={newWeddingData.rsvpContact}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        rsvpContact: e.target.value,
                      })
                    }
                  />
                </FormControl>
              </SimpleGrid>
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
              loadingText="Creating..."
            >
              Create Event
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
