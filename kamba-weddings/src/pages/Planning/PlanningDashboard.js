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
  Text,
  Button,
  Stack,
  Progress,
  Badge,
  HStack,
  VStack,
  Flex,
  Icon,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import WeddingSelector from "../../components/WeddingSelector";
import { useWedding } from "../../contexts/WeddingContext";
import { getTasks, getBudgetItems, getGuests, getPhotos, getTimelineEvents } from "../../firebase/firestore";
import { CalendarIcon, CheckCircleIcon, StarIcon, ViewIcon, TimeIcon, LinkIcon } from "@chakra-ui/icons";

export default function PlanningDashboard() {
  const { currentWedding } = useWedding();
  const [dashboardData, setDashboardData] = useState({
    tasks: [],
    budgetItems: [],
    guests: [],
    photos: [],
    timelineEvents: [],
    loading: true,
  });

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
        const [tasks, budgetItems, guests, photos, timelineEvents] = await Promise.all([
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
    (task) => task.completed
  ).length;
  const totalBudgetUsed = dashboardData.budgetItems.reduce(
    (sum, item) => sum + (item.actual || 0),
    0
  );
  const confirmedGuests = dashboardData.guests.filter(
    (guest) => guest.rsvpStatus === "attending"
  ).length;

  const daysUntilWedding = currentWedding?.date
    ? Math.ceil(
        (new Date(currentWedding.date) - new Date()) / (1000 * 60 * 60 * 24)
      )
    : null;

  const budgetPercentage = currentWedding?.totalBudget
    ? Math.round((totalBudgetUsed / currentWedding.totalBudget) * 100)
    : 0;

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
      <Stack spacing={8}>
        <WeddingSelector />

        {currentWedding && (
          <>
            <Box>
              <Heading size="lg" color="brand.500" mb={2}>
                Wedding Planning Dashboard
              </Heading>
              <Text color="gray.600">
                Welcome to your comprehensive wedding planning suite
              </Text>
            </Box>

            {/* Stats Overview */}
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              spacing={{ base: 5, lg: 8 }}
            >
              <StatCard
                icon={CalendarIcon}
                label="Days Until Wedding"
                value={daysUntilWedding !== null ? daysUntilWedding : "-"}
                helpText={
                  currentWedding?.date
                    ? new Date(currentWedding.date).toLocaleDateString()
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
                        (completedTasks / dashboardData.tasks.length) * 100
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
                          Wedding Checklist
                        </Heading>
                        <Badge colorScheme="brand" variant="subtle">
                          {dashboardData.tasks.length > 0
                            ? Math.round(
                                (completedTasks / dashboardData.tasks.length) *
                                  100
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
                      <Text fontSize="sm" color="gray.600">
                        {confirmedGuests} confirmed,{" "}
                        {dashboardData.guests.length - confirmedGuests} pending
                      </Text>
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
                        <Badge colorScheme={currentWedding?.portalEnabled ? "green" : "red"} variant="solid">
                          {currentWedding?.portalEnabled ? "Active" : "Disabled"}
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.600">
                        Configure guest access, codes, and permissions for your wedding portal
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
                        {dashboardData.timelineEvents.filter(e => e.status === 'completed').length} completed, {' '}
                        {dashboardData.timelineEvents.filter(e => e.status === 'scheduled').length} scheduled
                      </Text>
                      <Progress
                        value={
                          dashboardData.timelineEvents.length > 0
                            ? (dashboardData.timelineEvents.filter(e => e.status === 'completed').length /
                               dashboardData.timelineEvents.length) * 100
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
                        Guest photos organized into beautiful wedding albums
                      </Text>
                      <HStack>
                        <Text fontSize="xs" color="gray.500">
                          {new Set(dashboardData.photos.map(p => p.uploadedBy).filter(Boolean)).size} contributors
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
              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
                <Button
                  as={RouterLink}
                  to="/bridal-services"
                  colorScheme="brand"
                  variant="outline"
                >
                  Book Bridal Services
                </Button>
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
                  Appfusion Studio
                </Text>
              </Text>
            </Box>
          </>
        )}
      </Stack>
    </Container>
  );
}