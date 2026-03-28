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

export default function WeddingSelector() {
  const {
    currentWedding,
    userWeddings,
    createNewWedding,
    switchWedding,
    loading,
  } = useWedding();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [newWeddingData, setNewWeddingData] = useState({
    couple: "",
    date: "",
    venue: "",
    address: "",
    time: "",
    totalBudget: 50000,
    rsvpDate: "",
    rsvpContact: "",
    status: "planning",
  });
  const [isCreating, setIsCreating] = useState(false);
  const toast = useToast();

  const handleCreateWedding = async () => {
    try {
      setIsCreating(true);
      await createNewWedding(newWeddingData);

      // Reset form
      setNewWeddingData({
        couple: "",
        date: "",
        venue: "",
        address: "",
        time: "",
        totalBudget: 50000,
        rsvpDate: "",
        rsvpContact: "",
        status: "planning",
      });

      onClose();
      toast({
        title: "Wedding created!",
        description: "Your new wedding has been created successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error creating wedding:", error);
      toast({
        title: "Error creating wedding",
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
        title: "Wedding switched",
        description: "You are now managing a different wedding",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error switching wedding:", error);
      toast({
        title: "Error switching wedding",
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
              Welcome to MUCADO!
            </Heading>
            <Text color="gray.600" fontSize="lg" mb={6}>
              Start planning your dream wedding by creating your first wedding
              event
            </Text>
          </Box>

          <Card maxW="md" w="full">
            <CardBody textAlign="center" py={12}>
              <CalendarIcon boxSize={16} color="gold.500" mb={6} />
              <Heading size="md" mb={4}>
                Create Your First Wedding
              </Heading>
              <Text color="gray.600" mb={6}>
                Set up your wedding details and start planning with our
                comprehensive tools
              </Text>
              <Button
                leftIcon={<AddIcon />}
                colorScheme="gold"
                size="lg"
                onClick={onOpen}
              >
                Create Wedding Event
              </Button>
            </CardBody>
          </Card>

          <Text fontSize="sm" color="gray.500">
            You can create multiple wedding events and switch between them
            anytime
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
                <FormControl>
                  <FormLabel>Couple Names</FormLabel>
                  <Input
                    placeholder="e.g., Sarah Johnson & John Smith"
                    value={newWeddingData.couple}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        couple: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <HStack w="full" spacing={4}>
                  <FormControl>
                    <FormLabel>Wedding Date</FormLabel>
                    <Input
                      type="date"
                      value={newWeddingData.date}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          date: e.target.value,
                        })
                      }
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel>Wedding Time</FormLabel>
                    <Input
                      type="time"
                      value={newWeddingData.time}
                      onChange={(e) =>
                        setNewWeddingData({
                          ...newWeddingData,
                          time: e.target.value,
                        })
                      }
                    />
                  </FormControl>
                </HStack>

                <FormControl>
                  <FormLabel>Venue</FormLabel>
                  <Input
                    placeholder="Wedding venue name"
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

                <HStack w="full" spacing={4}>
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
                </HStack>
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
              {currentWedding?.couple || "Select a Wedding"}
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
                        <Text fontWeight="600">{wedding.couple}</Text>
                        <HStack>
                          <Badge size="sm" colorScheme="gold">
                            {wedding.status || "planning"}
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
            <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} spacing={{ base: 2, md: 3 }} mt={3}>
              {currentWedding.couple && (
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                    Couple
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    {currentWedding.couple}
                  </Text>
                </Box>
              )}
              {currentWedding.date && (
                <Box>
                  <Text fontSize="xs" textTransform="uppercase" letterSpacing="0.06em" color="gray.500">
                    Date
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    {new Date(currentWedding.date).toLocaleDateString()}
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
          New Wedding
        </Button>
      </Stack>

      {/* Create Wedding Modal - Same as above */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Create New</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Couple Names</FormLabel>
                <Input
                  placeholder="e.g., Sarah Johnson & John Smith"
                  value={newWeddingData.couple}
                  onChange={(e) =>
                    setNewWeddingData({
                      ...newWeddingData,
                      couple: e.target.value,
                    })
                  }
                />
              </FormControl>

              <HStack w="full" spacing={4}>
                <FormControl>
                  <FormLabel>Wedding Date</FormLabel>
                  <Input
                    type="date"
                    value={newWeddingData.date}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        date: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <FormControl>
                  <FormLabel>Wedding Time</FormLabel>
                  <Input
                    type="time"
                    value={newWeddingData.time}
                    onChange={(e) =>
                      setNewWeddingData({
                        ...newWeddingData,
                        time: e.target.value,
                      })
                    }
                  />
                </FormControl>
              </HStack>

              <FormControl>
                <FormLabel>Venue</FormLabel>
                <Input
                  placeholder="Wedding venue name"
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

              <HStack w="full" spacing={4}>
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
              </HStack>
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
              Create Wedding
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
