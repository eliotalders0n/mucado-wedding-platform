import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Stack,
  Button,
  SimpleGrid,
  Card,
  CardBody,
  CardHeader,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  useDisclosure,
  useToast,
  Badge,
  Icon,
  Tooltip,
  useColorModeValue,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import {
  EditIcon,
  LinkIcon,
  CopyIcon,
  CheckIcon,
  InfoIcon,
} from "@chakra-ui/icons";
import { useState, useRef, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import WeddingInvitation from "../../components/WeddingInvitation";
import InvitationDesignSelector from "../../components/InvitationDesignSelector";
import {
  getEventDate,
  getEventDisplayName,
  getEventHostName,
  getEventTime,
  getEventTypeConfig,
  getEventTypeLabel,
} from "../../data/eventTypes";

export default function InvitationPreview() {
  const { currentWedding, updateCurrentWedding } = useWedding();
  const [selectedDesign, setSelectedDesign] = useState("classic");
  const [editDetails, setEditDetails] = useState({
    eventName: "",
    eventDate: "",
    venue: "",
    address: "",
    eventTime: "",
    rsvpDate: "",
    rsvpContact: "",
    loading: false,
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const invitationRef = useRef();

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const eventTypeConfig = getEventTypeConfig(currentWedding?.eventType);
  const eventTypeLabel = getEventTypeLabel(currentWedding?.eventType);
  const eventDisplayName = getEventDisplayName(currentWedding);
  const eventDate = getEventDate(currentWedding);
  const eventHostName = getEventHostName(currentWedding);

  // Load design from wedding data
  useEffect(() => {
    if (currentWedding?.invitationDesign) {
      setSelectedDesign(currentWedding.invitationDesign);
    }
  }, [currentWedding]);

  // Handle design change
  const handleDesignChange = async (newDesign) => {
    setSelectedDesign(newDesign);

    if (currentWedding) {
      try {
        await updateCurrentWedding({ invitationDesign: newDesign });
        toast({
          title: "Design updated!",
          description: `Your invitation design has been changed to ${
            newDesign === "classic"
              ? "Classic Garden"
              : newDesign === "modern"
                ? "Modern Minimal"
                : newDesign === "editorial-monogram"
                  ? "Editorial Monogram"
                : newDesign === "gold-frame"
                  ? "Gold Frame"
                : newDesign === "wreath-monogram"
                  ? "Wreath Monogram"
                : newDesign === "side-botanical"
                  ? "Side Botanical"
                  : newDesign === "gilded-botanical"
                    ? "Gilded Botanical"
                  : "Elegant Traditional"
          }.`,
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      } catch (error) {
        console.error("Error updating design:", error);
        toast({
          title: "Error updating design",
          description: "Please try again later.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    }
  };

  const openEditModal = () => {
    if (currentWedding) {
      setEditDetails({
        eventName: getEventDisplayName(currentWedding) || "",
        eventDate: getEventDate(currentWedding) || "",
        venue: currentWedding.venue || "",
        address: currentWedding.address || "",
        eventTime: getEventTime(currentWedding) || "",
        rsvpDate: currentWedding.rsvpDate || "",
        rsvpContact: currentWedding.rsvpContact || "",
        loading: false,
      });
      onOpen();
    }
  };

  const handleSaveDetails = async () => {
    if (!currentWedding) return;

    try {
      setEditDetails((prev) => ({ ...prev, loading: true }));

      const updatedDetails = {
        eventName: editDetails.eventName.trim(),
        hostName: editDetails.eventName.trim(),
        eventDate: editDetails.eventDate,
        venue: editDetails.venue.trim(),
        address: editDetails.address.trim(),
        eventTime: editDetails.eventTime,
        rsvpDate: editDetails.rsvpDate,
        rsvpContact: editDetails.rsvpContact.trim(),
      };

      await updateCurrentWedding(updatedDetails);

      toast({
        title: "Invitation updated!",
        description: "Your event invitation details have been saved successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onClose();
    } catch (error) {
      console.error("Error updating invitation details:", error);
      toast({
        title: "Error updating invitation",
        description: "Please try again later.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setEditDetails((prev) => ({ ...prev, loading: false }));
    }
  };

  const portalUrl = currentWedding?.id
    ? `${window.location.origin}/portal/${currentWedding.id}`
    : "";
  const invitationUrl = currentWedding?.id
    ? `${window.location.origin}/invitation/${currentWedding.id}`
    : "";

  const handleCopyPortalLink = () => {
    navigator.clipboard.writeText(portalUrl);
    toast({
      title: "Portal link copied!",
      description: "Share this link with your guests",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  const handleCopyInvitationLink = () => {
    navigator.clipboard.writeText(invitationUrl);
    toast({
      title: "Invitation link copied!",
      description: "Share this beautiful invitation with anyone",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  if (!currentWedding) {
    return (
      <Container maxW="6xl" py={8}>
        <VStack spacing={6} textAlign="center">
          <Heading size="lg" color="brand.500">
            Invitation Preview
          </Heading>
          <Alert status="info" rounded="lg" maxW="md">
            <AlertIcon />
            <Box>
              <AlertTitle>No Event Selected!</AlertTitle>
              <AlertDescription>
                Please select an event from your dashboard to preview your
                invitation.
              </AlertDescription>
            </Box>
          </Alert>
        </VStack>
      </Container>
    );
  }

  return (
    <Box bg={bgColor} minH="100vh">
      <Container maxW="7xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Header */}
          <Box>
            <Stack
              direction={{ base: "column", md: "row" }}
              justify="space-between"
              align={{ base: "stretch", md: "center" }}
              spacing={{ base: 4, md: 6 }}
              mb={4}
            >
              <VStack align="start" spacing={2} minW={0}>
                <Heading
                  size="lg"
                  color="brand.500"
                  fontSize={{ base: "2xl", md: "3xl" }}
                >
                  Event Invitation Preview
                </Heading>
                <Text color="gray.600" fontSize={{ base: "md", md: "lg" }}>
                  Customize and share your {eventTypeLabel.toLowerCase()} invitation
                </Text>
              </VStack>

              <HStack
                spacing={3}
                justify={{ base: "stretch", md: "flex-end" }}
                w={{ base: "full", md: "auto" }}
              >
                <Tooltip label="Edit invitation details" hasArrow>
                  <Button
                    leftIcon={<EditIcon />}
                    colorScheme="brand"
                    variant="outline"
                    onClick={openEditModal}
                    w={{ base: "full", md: "auto" }}
                  >
                    Edit Details
                  </Button>
                </Tooltip>
              </HStack>
            </Stack>

            {/* Event Info Summary */}
            <Card shadow="sm" variant="outline">
              <CardBody py={4}>
                <SimpleGrid
                  columns={{ base: 1, sm: 2, lg: 4 }}
                  spacing={{ base: 4, md: 6 }}
                >
                  <VStack align="start" spacing={1}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      textTransform="uppercase"
                    >
                      {eventTypeConfig.hostLabel}
                    </Text>
                    <Text
                      fontWeight="bold"
                      color="brand.600"
                      fontSize={{ base: "lg", md: "md" }}
                    >
                      {eventHostName || eventDisplayName || "Not set"}
                    </Text>
                  </VStack>
                  <VStack align="start" spacing={1}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      textTransform="uppercase"
                    >
                      Date
                    </Text>
                    <Text
                      fontWeight="bold"
                      color="brand.600"
                      fontSize={{ base: "lg", md: "md" }}
                    >
                      {eventDate
                        ? new Date(eventDate).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )
                        : "Not set"}
                    </Text>
                  </VStack>
                  <VStack align="start" spacing={1}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      textTransform="uppercase"
                    >
                      Venue
                    </Text>
                    <Text
                      fontWeight="bold"
                      color="brand.600"
                      fontSize={{ base: "lg", md: "md" }}
                      wordBreak="break-word"
                    >
                      {currentWedding.venue || "Not set"}
                    </Text>
                  </VStack>
                  <VStack align="start" spacing={1}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      textTransform="uppercase"
                    >
                      Portal Status
                    </Text>
                    <Badge
                      colorScheme={
                        currentWedding.portalEnabled ? "green" : "red"
                      }
                      variant="solid"
                    >
                      {currentWedding.portalEnabled ? "Active" : "Disabled"}
                    </Badge>
                  </VStack>
                </SimpleGrid>
              </CardBody>
            </Card>
          </Box>

          {/* Design Selection */}
          <Card shadow="lg">
            <CardHeader>
              <HStack spacing={3}>
                <Icon as={EditIcon} color="brand.500" />
                <Heading size="md" color="brand.500">
                  Choose Your Design
                </Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <VStack spacing={6} align="stretch">
                <Text color="gray.600" fontSize="lg">
                  Select from our beautiful invitation designs
                </Text>

                <InvitationDesignSelector
                  selectedDesign={selectedDesign}
                  onDesignChange={handleDesignChange}
                />
              </VStack>
            </CardBody>
          </Card>

          {/* Main Content */}
          <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={2}>
            {/* Invitation Preview */}
            <Card shadow="lg" bg="white">
              <CardHeader>
                <HStack justify="space-between">
                  <Heading size="md" color="brand.500">
                    Live Preview
                  </Heading>
                  <Badge colorScheme="gold" variant="outline">
                    Updates Real-time
                  </Badge>
                </HStack>
              </CardHeader>
              <CardBody>
                <Box
                  p={{ base: 1, md: 2 }}
                  bg="gray.50"
                  rounded="xl"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  minH={{ base: "560px", md: "640px" }}
                >
                  <Box ref={invitationRef}>
                    <WeddingInvitation
                      wedding={currentWedding}
                      design={selectedDesign}
                      showPortalLink={true}
                      showRSVP={true}
                      showShareLink={true}
                      isPreview={false}
                    />
                  </Box>
                </Box>
              </CardBody>
            </Card>

            {/* Controls and Information */}
            <VStack spacing={6} align="stretch">
              {/* Portal Sharing */}
              <Card shadow="lg">
                <CardHeader>
                  <HStack spacing={3}>
                    <Icon as={LinkIcon} color="brand.500" />
                    <Heading size="md" color="brand.500">
                      Guest Portal
                    </Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Text color="gray.600" lineHeight="1.6">
                      Share your interactive guest portal with guests for
                      photo uploads, timeline updates, and more event
                      features.
                    </Text>

                    <Box
                      p={4}
                      bg="gray.50"
                      rounded="lg"
                      border="1px solid"
                      borderColor="gray.200"
                    >
                      <Text
                        fontSize="sm"
                        fontFamily="mono"
                        color="gray.700"
                        wordBreak="break-all"
                      >
                        {portalUrl || "Portal URL will appear here"}
                      </Text>
                    </Box>

                    <HStack spacing={3}>
                      <Button
                        leftIcon={<CopyIcon />}
                        colorScheme="brand"
                        variant="outline"
                        onClick={handleCopyPortalLink}
                        isDisabled={!portalUrl}
                        flex={1}
                      >
                        Copy Link
                      </Button>
                      <Button
                        as="a"
                        href={portalUrl}
                        target="_blank"
                        colorScheme="brand"
                        isDisabled={!portalUrl}
                        flex={1}
                      >
                        Open Portal
                      </Button>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>

              {/* Tips and Guidelines */}
              <Card shadow="lg">
                <CardHeader>
                  <HStack spacing={3}>
                    <Icon as={InfoIcon} color="gold.500" />
                    <Heading size="md" color="gold.500">
                      Invitation Tips
                    </Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <VStack spacing={3} align="stretch">
                    <HStack align="start" spacing={3}>
                      <Icon as={CheckIcon} color="green.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Keep the event name concise so it fits cleanly on the invitation
                      </Text>
                    </HStack>
                    <HStack align="start" spacing={3}>
                      <Icon as={CheckIcon} color="green.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Include full venue address for guests to find the
                        location easily
                      </Text>
                    </HStack>
                    <HStack align="start" spacing={3}>
                      <Icon as={CheckIcon} color="green.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Set RSVP deadline far enough ahead to confirm numbers
                      </Text>
                    </HStack>
                    <HStack align="start" spacing={3}>
                      <Icon as={CheckIcon} color="green.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Provide multiple contact options for RSVP responses
                      </Text>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>

              {/* Quick Actions */}
              <Card shadow="lg">
                <CardHeader>
                  <Heading size="md" color="elegant.500">
                    Quick Actions
                  </Heading>
                </CardHeader>
                <CardBody>
                  <Stack
                    direction={{ base: "column", sm: "row" }}
                    spacing={3}
                    align="stretch"
                  >
                    <Button
                      leftIcon={<EditIcon />}
                      colorScheme="brand"
                      variant="outline"
                      onClick={openEditModal}
                      size="sm"
                      w="full"
                      minH="44px"
                      whiteSpace="normal"
                    >
                      Edit Invitation Details
                    </Button>
                    <Button
                      leftIcon={<CopyIcon />}
                      colorScheme="brand"
                      variant="outline"
                      onClick={handleCopyPortalLink}
                      isDisabled={!portalUrl}
                      size="sm"
                      w="full"
                      minH="44px"
                      whiteSpace="normal"
                    >
                      Copy Portal Link
                    </Button>
                  </Stack>
                </CardBody>
              </Card>
            </VStack>
          </SimpleGrid>
        </VStack>

        {/* Edit Modal */}
        <Modal isOpen={isOpen} onClose={onClose} size="xl">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>
              <HStack spacing={3}>
                <Icon as={EditIcon} color="brand.500" />
                <Text>Edit Invitation Details</Text>
              </HStack>
            </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={6}>
                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                  <FormControl>
                    <FormLabel fontWeight="semibold">
                      {eventTypeConfig.nameLabel}
                    </FormLabel>
                    <Input
                      value={editDetails.eventName}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          eventName: e.target.value,
                        }))
                      }
                      placeholder="e.g., Annual Leadership Dinner"
                      bg="white"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="semibold">
                      {eventTypeConfig.dateLabel}
                    </FormLabel>
                    <Input
                      type="date"
                      value={editDetails.eventDate}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          eventDate: e.target.value,
                        }))
                      }
                      bg="white"
                    />
                  </FormControl>
                </SimpleGrid>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                  <FormControl>
                    <FormLabel fontWeight="semibold">Venue Name</FormLabel>
                    <Input
                      value={editDetails.venue}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          venue: e.target.value,
                        }))
                      }
                      placeholder="e.g., kabangwe Kingdom Hall"
                      bg="white"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="semibold">
                      {eventTypeConfig.timeLabel}
                    </FormLabel>
                    <Input
                      type="time"
                      value={editDetails.eventTime}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          eventTime: e.target.value,
                        }))
                      }
                      bg="white"
                    />
                  </FormControl>
                </SimpleGrid>

                <FormControl>
                  <FormLabel fontWeight="semibold">Venue Address</FormLabel>
                  <Input
                    value={editDetails.address}
                    onChange={(e) =>
                      setEditDetails((prev) => ({
                        ...prev,
                        address: e.target.value,
                      }))
                    }
                    placeholder="e.g., opposite kabangwe police post"
                    bg="white"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="semibold">RSVP Deadline</FormLabel>
                  <Input
                    type="date"
                    value={editDetails.rsvpDate}
                    onChange={(e) =>
                      setEditDetails((prev) => ({
                        ...prev,
                        rsvpDate: e.target.value,
                      }))
                    }
                    bg="white"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="semibold">
                    RSVP Contact Information
                  </FormLabel>
                  <Textarea
                    value={editDetails.rsvpContact}
                    onChange={(e) =>
                      setEditDetails((prev) => ({
                        ...prev,
                        rsvpContact: e.target.value,
                      }))
                    }
                    placeholder="e.g., Mrs Kasanda 0977851254, Mr Hosea Chishala 0977248961"
                    rows={3}
                    bg="white"
                    resize="vertical"
                  />
                </FormControl>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="brand"
                onClick={handleSaveDetails}
                isLoading={editDetails.loading}
                loadingText="Saving..."
              >
                Save Changes
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
}
