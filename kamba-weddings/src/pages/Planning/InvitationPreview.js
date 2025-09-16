import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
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
  Divider,
  Badge,
  Icon,
  Tooltip,
  useColorModeValue,
  Stack,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  ButtonGroup,
  RadioGroup,
  Radio,
} from "@chakra-ui/react";
import {
  EditIcon,
  DownloadIcon,
  LinkIcon,
  CopyIcon,
  CheckIcon,
  InfoIcon,
  CalendarIcon,
  ExternalLinkIcon,
} from "@chakra-ui/icons";
import { useState, useRef, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import WeddingInvitation from "../../components/WeddingInvitation";
import html2canvas from "html2canvas";

export default function InvitationPreview() {
  const { currentWedding, updateCurrentWedding } = useWedding();
  const [selectedDesign, setSelectedDesign] = useState("classic");
  const [editDetails, setEditDetails] = useState({
    couple: "",
    date: "",
    venue: "",
    address: "",
    time: "",
    rsvpDate: "",
    rsvpContact: "",
    loading: false,
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const invitationRef = useRef();

  const bgColor = useColorModeValue("gray.50", "gray.900");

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
          description: `Your invitation design has been changed to ${newDesign === 'classic' ? 'Classic Garden' : newDesign === 'modern' ? 'Modern Minimal' : 'Elegant Traditional'}.`,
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
        couple: currentWedding.couple || "",
        date: currentWedding.date || "",
        venue: currentWedding.venue || "",
        address: currentWedding.address || "",
        time: currentWedding.time || "",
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
        couple: editDetails.couple.trim(),
        date: editDetails.date,
        venue: editDetails.venue.trim(),
        address: editDetails.address.trim(),
        time: editDetails.time,
        rsvpDate: editDetails.rsvpDate,
        rsvpContact: editDetails.rsvpContact.trim(),
      };

      await updateCurrentWedding(updatedDetails);

      toast({
        title: "Invitation updated!",
        description:
          "Your wedding invitation details have been saved successfully.",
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

  const handleDownloadInvitation = async () => {
    if (!invitationRef.current) return;

    try {
      toast({
        title: "Preparing download...",
        description: "Generating high-quality image of your invitation.",
        status: "info",
        duration: 2000,
        isClosable: true,
      });

      const canvas = await html2canvas(invitationRef.current, {
        backgroundColor: "#f8f6f3",
        scale: 3, // Higher quality
        useCORS: true,
        allowTaint: true,
        foreignObjectRendering: true,
        logging: false,
        width: invitationRef.current.scrollWidth,
        height: invitationRef.current.scrollHeight,
      });

      const link = document.createElement("a");
      const coupleNames = currentWedding?.couple
        ? currentWedding.couple
            .replace(/[^a-zA-Z0-9\s]/g, "")
            .replace(/\s+/g, "-")
        : "Wedding";

      link.download = `${coupleNames}-Invitation.png`;
      link.href = canvas.toDataURL("image/png", 1.0);

      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Invitation downloaded!",
        description:
          "Your wedding invitation image has been saved to Downloads.",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error downloading invitation:", error);
      toast({
        title: "Download failed",
        description:
          "There was an error generating the invitation image. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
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

  const handleShareInvitation = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${currentWedding?.couple || "Wedding"} Invitation`,
          text: `You're invited to ${currentWedding?.couple || "our"} wedding!`,
          url: invitationUrl,
        });

        toast({
          title: "Invitation shared!",
          description: "The invitation has been shared successfully.",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          handleCopyInvitationLink();
        }
      }
    } else {
      handleCopyInvitationLink();
    }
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
              <AlertTitle>No Wedding Selected!</AlertTitle>
              <AlertDescription>
                Please select a wedding from your dashboard to preview your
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
            <HStack justify="space-between" align="center" mb={4}>
              <VStack align="start" spacing={1}>
                <Heading size="lg" color="brand.500">
                  Wedding Invitation Preview
                </Heading>
                <Text color="gray.600" fontSize="lg">
                  Customize and share your beautiful wedding invitation
                </Text>
              </VStack>

              <HStack spacing={3}>
                <Tooltip label="Edit invitation details" hasArrow>
                  <Button
                    leftIcon={<EditIcon />}
                    colorScheme="brand"
                    variant="outline"
                    onClick={openEditModal}
                  >
                    Edit Details
                  </Button>
                </Tooltip>

                {/* <Tooltip label="Download as image" hasArrow>
                  <Button
                    leftIcon={<DownloadIcon />}
                    colorScheme="gold"
                    onClick={handleDownloadInvitation}
                  >
                    Download
                  </Button>
                </Tooltip> */}
              </HStack>
            </HStack>

            {/* Wedding Info Summary */}
            <Card shadow="sm" variant="outline">
              <CardBody py={4}>
                <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
                  <VStack align="start" spacing={1}>
                    <Text
                      fontSize="xs"
                      fontWeight="semibold"
                      color="gray.500"
                      textTransform="uppercase"
                    >
                      Couple
                    </Text>
                    <Text fontWeight="bold" color="brand.600">
                      {currentWedding.couple || "Not set"}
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
                    <Text fontWeight="bold" color="brand.600">
                      {currentWedding.date
                        ? new Date(currentWedding.date).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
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
                    <Text fontWeight="bold" color="brand.600">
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

                <RadioGroup value={selectedDesign} onChange={handleDesignChange}>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                    {/* Classic Design Preview */}
                    <Card
                      cursor="pointer"
                      border="2px solid"
                      borderColor={selectedDesign === "classic" ? "brand.500" : "gray.200"}
                      bg={selectedDesign === "classic" ? "brand.50" : "white"}
                      onClick={() => handleDesignChange("classic")}
                      transition="all 0.2s"
                      _hover={{ shadow: "md" }}
                    >
                      <CardHeader pb={2}>
                        <Radio value="classic" colorScheme="brand">
                          <Text fontWeight="bold" color="brand.600">
                            Classic Garden
                          </Text>
                        </Radio>
                      </CardHeader>
                      <CardBody pt={0}>
                        <VStack spacing={2} align="stretch">
                          <Box
                            h="200px"
                            bg="gray.50"
                            rounded="md"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            position="relative"
                            overflow="hidden"
                          >
                            {/* Mini preview of classic design */}
                            <Box transform="scale(0.4)" transformOrigin="center">
                              <WeddingInvitation
                                wedding={{
                                  couple: "Alice & John",
                                  date: "2024-06-15",
                                  time: "14:30",
                                  venue: "Garden Hall",
                                  address: "123 Main St"
                                }}
                                design="classic"
                                showRSVP={false}
                                showPortalLink={false}
                                showShareLink={false}
                                isPreview={true}
                              />
                            </Box>
                          </Box>
                          <Text fontSize="sm" color="gray.600" textAlign="center">
                            Elegant watercolor elements with gold accents and classic typography
                          </Text>
                        </VStack>
                      </CardBody>
                    </Card>

                    {/* Modern Design Preview */}
                    <Card
                      cursor="pointer"
                      border="2px solid"
                      borderColor={selectedDesign === "modern" ? "brand.500" : "gray.200"}
                      bg={selectedDesign === "modern" ? "brand.50" : "white"}
                      onClick={() => handleDesignChange("modern")}
                      transition="all 0.2s"
                      _hover={{ shadow: "md" }}
                    >
                      <CardHeader pb={2}>
                        <Radio value="modern" colorScheme="brand">
                          <Text fontWeight="bold" color="brand.600">
                            Modern Minimal
                          </Text>
                        </Radio>
                      </CardHeader>
                      <CardBody pt={0}>
                        <VStack spacing={2} align="stretch">
                          <Box
                            h="200px"
                            bg="gray.50"
                            rounded="md"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            position="relative"
                            overflow="hidden"
                          >
                            {/* Mini preview of modern design */}
                            <Box transform="scale(0.4)" transformOrigin="center">
                              <WeddingInvitation
                                wedding={{
                                  couple: "Alice & John",
                                  date: "2024-06-15",
                                  time: "14:30",
                                  venue: "Garden Hall",
                                  address: "123 Main St"
                                }}
                                design="modern"
                                showRSVP={false}
                                showPortalLink={false}
                                showShareLink={false}
                                isPreview={true}
                              />
                            </Box>
                          </Box>
                          <Text fontSize="sm" color="gray.600" textAlign="center">
                            Clean lines, minimalist typography, and contemporary design
                          </Text>
                        </VStack>
                      </CardBody>
                    </Card>

                    {/* Elegant Design Preview */}
                    <Card
                      cursor="pointer"
                      border="2px solid"
                      borderColor={selectedDesign === "elegant" ? "brand.500" : "gray.200"}
                      bg={selectedDesign === "elegant" ? "brand.50" : "white"}
                      onClick={() => handleDesignChange("elegant")}
                      transition="all 0.2s"
                      _hover={{ shadow: "md" }}
                    >
                      <CardHeader pb={2}>
                        <Radio value="elegant" colorScheme="brand">
                          <Text fontWeight="bold" color="brand.600">
                            Elegant Traditional
                          </Text>
                        </Radio>
                      </CardHeader>
                      <CardBody pt={0}>
                        <VStack spacing={2} align="stretch">
                          <Box
                            h="200px"
                            bg="gray.50"
                            rounded="md"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            position="relative"
                            overflow="hidden"
                          >
                            {/* Mini preview of elegant design */}
                            <Box transform="scale(0.4)" transformOrigin="center">
                              <WeddingInvitation
                                wedding={{
                                  couple: "Alice & John",
                                  date: "2024-06-15",
                                  time: "14:30",
                                  venue: "Garden Hall",
                                  address: "123 Main St"
                                }}
                                design="elegant"
                                showRSVP={false}
                                showPortalLink={false}
                                showShareLink={false}
                                isPreview={true}
                              />
                            </Box>
                          </Box>
                          <Text fontSize="sm" color="gray.600" textAlign="center">
                            Ornate decorations, gold borders, and classic serif fonts
                          </Text>
                        </VStack>
                      </CardBody>
                    </Card>
                  </SimpleGrid>
                </RadioGroup>
              </VStack>
            </CardBody>
          </Card>

          {/* Main Content */}
          <SimpleGrid columns={{ base: 1, xl: 2 }} spacing={8}>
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
                  p={8}
                  bg="gray.50"
                  rounded="xl"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  minH="600px"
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
              {/* Invitation Sharing */}
              <Card shadow="lg">
                <CardHeader>
                  <HStack spacing={3}>
                    <Icon as={ExternalLinkIcon} color="gold.500" />
                    <Heading size="md" color="gold.500">
                      Share Invitation
                    </Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Text color="gray.600" lineHeight="1.6">
                      Share this beautiful wedding invitation with friends and
                      family. They can view it without needing to sign up or log
                      in.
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
                        {invitationUrl || "Invitation URL will appear here"}
                      </Text>
                    </Box>

                    <HStack spacing={3}>
                      <Button
                        leftIcon={<ExternalLinkIcon />}
                        colorScheme="gold"
                        onClick={handleShareInvitation}
                        isDisabled={!invitationUrl}
                        flex={1}
                      >
                        Share
                      </Button>
                      <Button
                        leftIcon={<CopyIcon />}
                        variant="outline"
                        colorScheme="gold"
                        onClick={handleCopyInvitationLink}
                        isDisabled={!invitationUrl}
                        flex={1}
                      >
                        Copy Link
                      </Button>
                    </HStack>
                  </VStack>
                </CardBody>
              </Card>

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
                      Share your interactive wedding portal with guests for
                      photo uploads, timeline updates, and more wedding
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
                        Keep couple names simple and elegant (e.g., "John &
                        Jane")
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
                        Set RSVP deadline 2-3 weeks before your wedding date
                      </Text>
                    </HStack>
                    <HStack align="start" spacing={3}>
                      <Icon as={CheckIcon} color="green.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Provide multiple contact options for RSVP responses
                      </Text>
                    </HStack>
                    {/* <HStack align="start" spacing={3}>
                      <Icon as={CalendarIcon} color="blue.500" mt={1} />
                      <Text fontSize="sm" color="gray.600">
                        Download and save your invitation for printing or sharing
                      </Text>
                    </HStack> */}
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
                  <HStack spacing={3}>
                    <Button
                      leftIcon={<EditIcon />}
                      colorScheme="brand"
                      variant="outline"
                      onClick={openEditModal}
                      size="sm"
                    >
                      Edit Invitation Details
                    </Button>
                    <Button
                      leftIcon={<ExternalLinkIcon />}
                      colorScheme="gold"
                      variant="outline"
                      onClick={handleShareInvitation}
                      isDisabled={!invitationUrl}
                      size="sm"
                    >
                      Share Invitation
                    </Button>
                    {/* <Button
                      leftIcon={<DownloadIcon />}
                      colorScheme="elegant"
                      variant="outline"
                      onClick={handleDownloadInvitation}
                      size="sm"
                    >
                      Download as Image
                    </Button> */}
                    <Button
                      leftIcon={<CopyIcon />}
                      colorScheme="brand"
                      variant="outline"
                      onClick={handleCopyPortalLink}
                      isDisabled={!portalUrl}
                      size="sm"
                    >
                      Copy Portal Link
                    </Button>
                  </HStack>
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
                    <FormLabel fontWeight="semibold">Couple Names</FormLabel>
                    <Input
                      value={editDetails.couple}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          couple: e.target.value,
                        }))
                      }
                      placeholder="e.g., Alice & Karen"
                      bg="white"
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel fontWeight="semibold">Wedding Date</FormLabel>
                    <Input
                      type="date"
                      value={editDetails.date}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          date: e.target.value,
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
                    <FormLabel fontWeight="semibold">Wedding Time</FormLabel>
                    <Input
                      type="time"
                      value={editDetails.time}
                      onChange={(e) =>
                        setEditDetails((prev) => ({
                          ...prev,
                          time: e.target.value,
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
