import {
  Box,
  Container,
  Heading,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Card,
  CardBody,
  CardHeader,
  Text,
  Button,
  Stack,
  Progress,
  Badge,
  HStack,
  VStack,
  Flex,
  Icon,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  useDisclosure,
  useToast,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import WeddingSelector from "../../components/WeddingSelector";
import { useWedding } from "../../contexts/WeddingContext";
import {
  getTasks,
  getBudgetItems,
  getGuests,
  getPhotos,
  getTimelineEvents,
} from "../../firebase/firestore";
import {
  CalendarIcon,
  CheckCircleIcon,
  StarIcon,
  ViewIcon,
  TimeIcon,
  LinkIcon,
  EditIcon,
  InfoIcon,
} from "@chakra-ui/icons";
import { useOnboarding, OnboardingWizard, OnboardingReminder } from "../../components/Onboarding";
import {
  getEventDate,
  getEventDisplayName,
  getEventHostName,
  getEventTime,
  getEventTypeConfig,
  getEventTypeLabel,
} from "../../data/eventTypes";

export default function PlanningDashboard() {
  const { currentWedding, updateCurrentWedding } = useWedding();
  const {
    showWizard,
    needsOnboarding,
    incompleteSteps,
    openWizard,
    isLoading: onboardingLoading
  } = useOnboarding();
  const [dashboardData, setDashboardData] = useState({
    tasks: [],
    budgetItems: [],
    guests: [],
    photos: [],
    timelineEvents: [],
    loading: true,
  });
  const [editDetails, setEditDetails] = useState({
    eventName: "",
    eventDate: "",
    venue: "",
    address: "",
    eventTime: "",
    totalBudget: 0,
    rsvpDate: "",
    rsvpContact: "",
    loading: false,
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  useEffect(() => {
    if (!currentWedding) {
      setDashboardData({
        tasks: [],
        budgetItems: [],
        guests: [],
        photos: [],
        timelineEvents: [],
        loading: false,
      });
      return;
    }

    const loadDashboardData = async () => {
      try {
        setDashboardData((prev) => ({ ...prev, loading: true }));
        const [tasks, budgetItems, guests, photos, timelineEvents] =
          await Promise.all([
            getTasks(currentWedding.id),
            getBudgetItems(currentWedding.id),
            getGuests(currentWedding.id),
            getPhotos(currentWedding.id),
            getTimelineEvents(currentWedding.id),
          ]);

        setDashboardData({
          tasks,
          budgetItems,
          guests,
          photos,
          timelineEvents,
          loading: false,
        });
      } catch (error) {
        console.error("Error loading dashboard data:", error);
        setDashboardData((prev) => ({ ...prev, loading: false }));
      }
    };

    loadDashboardData();
  }, [currentWedding]);

  const completedTasks = dashboardData.tasks.filter(
    (task) => task.completed,
  ).length;
  const totalBudgetUsed = dashboardData.budgetItems.reduce(
    (sum, item) => sum + (item.actual || 0),
    0,
  );
  const confirmedGuests = dashboardData.guests.filter(
    (guest) => guest.rsvpStatus === "attending",
  ).length;
  const confirmedGuestsWithPlusOnes = dashboardData.guests
    .filter((guest) => guest.rsvpStatus === "attending")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);

  const currentEventDate = getEventDate(currentWedding);
  const currentEventTypeConfig = getEventTypeConfig(currentWedding?.eventType);
  const daysUntilEvent = currentEventDate
    ? Math.ceil(
        (new Date(currentEventDate) - new Date()) / (1000 * 60 * 60 * 24),
      )
    : null;

  const budgetPercentage = currentWedding?.totalBudget
    ? Math.round((totalBudgetUsed / currentWedding.totalBudget) * 100)
    : 0;

  const openEditModal = () => {
    if (currentWedding) {
      setEditDetails({
        eventName: getEventDisplayName(currentWedding) || "",
        eventDate: getEventDate(currentWedding) || "",
        venue: currentWedding.venue || "",
        address: currentWedding.address || "",
        eventTime: getEventTime(currentWedding) || "",
        totalBudget: currentWedding.totalBudget || 0,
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
        totalBudget: parseFloat(editDetails.totalBudget) || 0,
        rsvpDate: editDetails.rsvpDate,
        rsvpContact: editDetails.rsvpContact.trim(),
      };

      await updateCurrentWedding(updatedDetails);

      toast({
        title: "Event details updated",
        description: "Your event information has been saved successfully.",
        status: "success",
        duration: 3000,
      });

      onClose();
    } catch (error) {
      console.error("Error updating event details:", error);
      toast({
        title: "Error updating details",
        description: "Please try again later.",
        status: "error",
        duration: 3000,
      });
    } finally {
      setEditDetails((prev) => ({ ...prev, loading: false }));
    }
  };

  const StatCard = ({ icon, label, value, helpText }) => (
    <Card shadow="lg" variant="outline">
      <CardBody>
        <HStack spacing={4}>
          <Flex
            w={12}
            h={12}
            align="center"
            justify="center"
            rounded="full"
            bg="gray.200"
          >
            <Icon as={icon} w={6} h={6} color="brand.600" />
          </Flex>
          <Box>
            <Stat>
              <StatLabel color="gray.500">{label}</StatLabel>
              <StatNumber>{value}</StatNumber>
              <StatHelpText>{helpText}</StatHelpText>
            </Stat>
          </Box>
        </HStack>
      </CardBody>
    </Card>
  );

  return (
    <Container maxW="7xl" py={8}>
      {/* Onboarding Reminder Banner */}
      {!onboardingLoading && incompleteSteps.length > 0 && (
        <OnboardingReminder
          incompleteSteps={incompleteSteps}
          onCompleteClick={openWizard}
        />
      )}

      <Stack spacing={8}>
        <WeddingSelector />

        {currentWedding && (
          <>
            <Box>
              <Heading size="lg" color="brand.500" mb={2}>
                Event Planning Dashboard
              </Heading>
              <Text color="gray.600">
                A focused workspace for this {getEventTypeLabel(currentWedding.eventType).toLowerCase()}.
              </Text>
            </Box>

            {/* Event Details */}
            <SimpleGrid columns={{ base: 1, xl: 1 }} spacing={8}>
              {/* Event Details Card */}
              <Card shadow="lg" variant="outline" bg="gradient.subtle">
                <CardHeader>
                  <HStack justify="space-between" align="center">
                    <HStack spacing={3}>
                      <Icon as={InfoIcon} color="brand.500" boxSize={5} />
                      <Heading size="md" color="brand.500">
                        Event Details
                      </Heading>
                    </HStack>
                    <Button
                      leftIcon={<EditIcon />}
                      colorScheme="brand"
                      variant="outline"
                      size="sm"
                      onClick={openEditModal}
                    >
                      Edit Details
                    </Button>
                  </HStack>
                </CardHeader>
                <CardBody pt={0}>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.700"
                      >
                        Event Type
                      </Text>
                      <Text fontSize="lg" fontWeight="bold" color="brand.600">
                        {getEventTypeLabel(currentWedding.eventType)}
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.700"
                      >
                        {currentEventTypeConfig.hostLabel}
                      </Text>
                      <Text fontSize="lg" fontWeight="bold" color="brand.600">
                        {getEventHostName(currentWedding) || "Not set"}
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.700"
                      >
                        {currentEventTypeConfig.dateLabel}
                      </Text>
                      <Text fontSize="lg" fontWeight="bold" color="brand.600">
                        {currentEventDate
                          ? new Date(currentEventDate).toLocaleDateString(
                              "en-US",
                              {
                                weekday: "long",
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              },
                            )
                          : "Not set"}
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.700"
                      >
                        Venue
                      </Text>
                      <Text fontSize="lg" fontWeight="bold" color="brand.600">
                        {currentWedding?.venue || "Not set"}
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={2}>
                      <Text
                        fontSize="sm"
                        fontWeight="semibold"
                        color="gray.700"
                      >
                        Total Budget
                      </Text>
                      <Text fontSize="lg" fontWeight="bold" color="brand.600">
                        K{currentWedding?.totalBudget?.toLocaleString() || "0"}
                      </Text>
                    </VStack>
                  </SimpleGrid>
                </CardBody>
              </Card>
            </SimpleGrid>

            {/* Stats Overview */}
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              spacing={{ base: 5, lg: 8 }}
            >
              <StatCard
                icon={CalendarIcon}
                label="Days Until Event"
                value={daysUntilEvent !== null ? daysUntilEvent : "-"}
                helpText={
                  currentEventDate
                    ? new Date(currentEventDate).toLocaleDateString()
                    : "No date set"
                }
              />
              <StatCard
                icon={CheckCircleIcon}
                label="Tasks Completed"
                value={`${completedTasks}/${dashboardData.tasks.length}`}
                helpText={`${
                  dashboardData.tasks.length > 0
                    ? Math.round(
                        (completedTasks / dashboardData.tasks.length) * 100,
                      )
                    : 0
                }% complete`}
              />
              <StatCard
                icon={StarIcon}
                label="Budget Used"
                value={`K${totalBudgetUsed.toLocaleString()}`}
                helpText={`${budgetPercentage}% of K${
                  currentWedding?.totalBudget?.toLocaleString() || "0"
                }`}
              />
            </SimpleGrid>

            {/* Planning Modules */}
            <Box>
              <Heading size="md" mb={6} color="elegant.700">
                Planning Modules
              </Heading>
              <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={6}>
                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="brand.500">
                          Event Checklist
                        </Heading>
                        <Badge colorScheme="brand" variant="subtle">
                          {dashboardData.tasks.length > 0
                            ? Math.round(
                                (completedTasks / dashboardData.tasks.length) *
                                  100,
                              )
                            : 0}
                          %
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        {completedTasks} of {dashboardData.tasks.length} tasks
                        completed
                      </Text>
                      <Progress
                        value={
                          dashboardData.tasks.length > 0
                            ? (completedTasks / dashboardData.tasks.length) *
                              100
                            : 0
                        }
                        size="sm"
                        colorScheme="brand"
                        rounded="md"
                      />
                      <Button
                        as={RouterLink}
                        to="/planning/checklist"
                        colorScheme="brand"
                        variant="outline"
                        size="sm"
                      >
                        Continue Planning
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>

                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="gold.500">
                          Budget Tracker
                        </Heading>
                        <Badge colorScheme="gold" variant="subtle">
                          {budgetPercentage}%
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        K{totalBudgetUsed.toLocaleString()} of K
                        {currentWedding?.totalBudget?.toLocaleString() || "0"}{" "}
                        used
                      </Text>
                      <Progress
                        value={budgetPercentage}
                        size="sm"
                        colorScheme="gold"
                        rounded="md"
                      />
                      <Button
                        as={RouterLink}
                        to="/planning/budget"
                        colorScheme="gold"
                        variant="outline"
                        size="sm"
                      >
                        Continue Planning
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>

                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="elegant.500">
                          Guest Management
                        </Heading>
                        <Badge colorScheme="elegant" variant="subtle">
                          {dashboardData.guests.length} guests
                        </Badge>
                      </HStack>
                      <VStack spacing={1} align="start">
                        <Text fontSize="sm" color="gray.600">
                          {confirmedGuests} confirmed,{" "}
                          {dashboardData.guests.length - confirmedGuests}{" "}
                          pending
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          Expected attendance: {confirmedGuestsWithPlusOnes}{" "}
                          people (with plus ones)
                        </Text>
                      </VStack>
                      <Progress
                        value={
                          dashboardData.guests.length > 0
                            ? (confirmedGuests / dashboardData.guests.length) *
                              100
                            : 0
                        }
                        size="sm"
                        colorScheme="elegant"
                        rounded="md"
                      />
                      <Button
                        as={RouterLink}
                        to="/planning/guests"
                        colorScheme="elegant"
                        variant="outline"
                        size="sm"
                      >
                        Continue Planning
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>
              </SimpleGrid>
            </Box>

            {/* Guest Portal Management */}
            <Box>
              <Heading size="md" mb={6} color="elegant.700">
                Guest Portal Management
              </Heading>
              <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={6}>
                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="brand.500">
                          Portal Settings
                        </Heading>
                        <Badge
                          colorScheme={
                            currentWedding?.portalEnabled ? "green" : "red"
                          }
                          variant="solid"
                        >
                          {currentWedding?.portalEnabled
                            ? "Active"
                            : "Disabled"}
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        Configure guest access, codes, and permissions for your
                        event portal
                      </Text>
                      <Button
                        as={RouterLink}
                        to="/planning/portal-settings"
                        colorScheme="brand"
                        variant="outline"
                        size="sm"
                        leftIcon={<LinkIcon />}
                      >
                        Manage Portal
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>

                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="gold.500">
                          Timeline Events
                        </Heading>
                        <Badge colorScheme="gold" variant="subtle">
                          {dashboardData.timelineEvents.length} events
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        {
                          dashboardData.timelineEvents.filter(
                            (e) => e.status === "completed",
                          ).length
                        }{" "}
                        completed,{" "}
                        {
                          dashboardData.timelineEvents.filter(
                            (e) => e.status === "scheduled",
                          ).length
                        }{" "}
                        scheduled
                      </Text>
                      <Progress
                        value={
                          dashboardData.timelineEvents.length > 0
                            ? (dashboardData.timelineEvents.filter(
                                (e) => e.status === "completed",
                              ).length /
                                dashboardData.timelineEvents.length) *
                              100
                            : 0
                        }
                        size="sm"
                        colorScheme="gold"
                        rounded="md"
                      />
                      <Button
                        as={RouterLink}
                        to="/planning/timeline"
                        colorScheme="gold"
                        variant="outline"
                        size="sm"
                        leftIcon={<TimeIcon />}
                      >
                        Manage Timeline
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>

                <Card shadow="lg" variant="outline">
                  <CardBody>
                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Heading size="sm" color="elegant.500">
                          Photo Gallery
                        </Heading>
                        <Badge colorScheme="elegant" variant="subtle">
                          {dashboardData.photos.length} photos
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        Guest photos organized into event albums
                      </Text>
                      <HStack>
                        <Text fontSize="xs" color="gray.500">
                          {
                            new Set(
                              dashboardData.photos
                                .map((p) => p.uploadedBy)
                                .filter(Boolean),
                            ).size
                          }{" "}
                          contributors
                        </Text>
                      </HStack>
                      <Button
                        as={RouterLink}
                        to="/planning/photos"
                        colorScheme="elegant"
                        variant="outline"
                        size="sm"
                        leftIcon={<ViewIcon />}
                      >
                        Manage Photos
                      </Button>
                    </Stack>
                  </CardBody>
                </Card>
              </SimpleGrid>
            </Box>

            {/* Quick Actions */}
            <Box>
              <Heading size="md" mb={6} color="elegant.700">
                Quick Actions
              </Heading>
              <SimpleGrid columns={{ base: 2, md: 3 }} spacing={4}>
                <Button
                  as={RouterLink}
                  to="/planning/checklist"
                  colorScheme="gold"
                  variant="outline"
                >
                  View Checklist
                </Button>
                <Button
                  as={RouterLink}
                  to="/planning/budget"
                  colorScheme="elegant"
                  variant="outline"
                >
                  Update Budget
                </Button>
                <Button
                  as={RouterLink}
                  to="/planning/guests"
                  colorScheme="brand"
                  variant="outline"
                >
                  Manage Guests
                </Button>
              </SimpleGrid>
            </Box>

            {/* Technology Credit */}
            <Box bg="white" p={4} rounded="lg" textAlign="center" shadow="sm">
              <Text fontSize="sm" color="gray.600">
                Digital planning powered by{" "}
                <Text as="span" fontWeight="600" color="gold.500">
                  <a href="https://appsetstudio.com/">Appfusion Studio</a>
                </Text>
              </Text>
            </Box>
          </>
        )}
      </Stack>

      {/* Edit Event Details Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack spacing={3}>
              <Icon as={EditIcon} color="brand.500" />
              <Text>Edit Event Details</Text>
            </HStack>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={6}>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                <FormControl>
                  <FormLabel fontWeight="semibold">
                    {currentEventTypeConfig.nameLabel}
                  </FormLabel>
                  <Input
                    value={editDetails.eventName}
                    onChange={(e) =>
                      setEditDetails((prev) => ({
                        ...prev,
                        eventName: e.target.value,
                      }))
                    }
                    placeholder="Enter the event name"
                    bg="white"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="semibold">
                    {currentEventTypeConfig.dateLabel}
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
                    placeholder="e.g., Kingdom Hall"
                    bg="white"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontWeight="semibold">
                    {currentEventTypeConfig.timeLabel}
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

              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                <FormControl>
                  <FormLabel fontWeight="semibold">
                    Total Budget (Kwacha)
                  </FormLabel>
                  <NumberInput
                    value={editDetails.totalBudget}
                    onChange={(valueString) =>
                      setEditDetails((prev) => ({
                        ...prev,
                        totalBudget: valueString,
                      }))
                    }
                    min={0}
                  >
                    <NumberInputField placeholder="0" bg="white" />
                  </NumberInput>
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
              </SimpleGrid>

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
                  rows={2}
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
              Save Details
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Onboarding Wizard Modal */}
      <OnboardingWizard isOpen={showWizard || needsOnboarding} />
    </Container>
  );
}
