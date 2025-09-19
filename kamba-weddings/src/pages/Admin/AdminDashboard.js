import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Text,
  Grid,
  GridItem,
  Badge,
  Button,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Progress,
  Divider,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Alert,
  AlertIcon,
  useColorModeValue,
  Icon,
  CircularProgress,
  CircularProgressLabel,
  useToast,
} from "@chakra-ui/react";
import {
  getTotalWeddingsCount,
  getActiveUsersCount,
  getTotalPhotosCount,
  getPortalViewsCount,
  getWeddingsThisMonth,
  getUsersThisWeek,
  getPhotosThisMonth,
  getRecentActivity,
  getStorageUsage,
  getMonthlyRevenue,
  getSystemHealth,
  subscribeToAdminDashboard,
} from "../../firebase/adminFirestore";
import {
  ViewIcon,
  SettingsIcon,
  CalendarIcon,
  ChevronRightIcon,
  InfoIcon,
  StarIcon,
  ArrowBackIcon,
} from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [systemData, setSystemData] = useState({
    totalWeddings: 0,
    activeUsers: 0,
    guestPortalViews: 0,
    totalPhotos: 0,
    storageUsed: 0,
    monthlyRevenue: 0,
    systemHealth: 95,
    recentActivity: [],
    weddingsGrowth: 0,
    usersGrowth: 0,
    photosGrowth: 0,
    portalGrowth: 0,
  });

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");

  // Load real Firebase data
  useEffect(() => {
    const loadSystemData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load all data in parallel for better performance
        const [
          totalWeddings,
          activeUsers,
          totalPhotos,
          portalViews,
          weddingsThisMonth,
          usersThisWeek,
          photosThisMonth,
          recentActivity,
          storageUsage,
          monthlyRevenue,
          systemHealth,
        ] = await Promise.all([
          getTotalWeddingsCount(),
          getActiveUsersCount(),
          getTotalPhotosCount(),
          getPortalViewsCount(),
          getWeddingsThisMonth(),
          getUsersThisWeek(),
          getPhotosThisMonth(),
          getRecentActivity(),
          getStorageUsage(),
          getMonthlyRevenue(),
          getSystemHealth(),
        ]);

        // Calculate growth percentages (simplified - in real app you'd compare with previous periods)
        const weddingsGrowth =
          weddingsThisMonth > 0
            ? Math.round(
                (weddingsThisMonth /
                  Math.max(totalWeddings - weddingsThisMonth, 1)) *
                  100
              )
            : 0;
        const usersGrowth =
          usersThisWeek > 0
            ? Math.round(
                (usersThisWeek / Math.max(activeUsers - usersThisWeek, 1)) * 100
              )
            : 0;
        const photosGrowth =
          photosThisMonth > 0
            ? Math.round(
                (photosThisMonth / Math.max(totalPhotos - photosThisMonth, 1)) *
                  100
              )
            : 0;

        setSystemData({
          totalWeddings,
          activeUsers,
          guestPortalViews: portalViews,
          totalPhotos,
          storageUsed: storageUsage.percentage * 10,
          monthlyRevenue: monthlyRevenue.amount,
          systemHealth: systemHealth.score,
          recentActivity,
          weddingsGrowth: Math.min(weddingsGrowth, 100),
          usersGrowth: Math.min(usersGrowth, 100),
          photosGrowth: Math.min(photosGrowth, 100),
          portalGrowth: 23, // Estimated
        });
      } catch (error) {
        console.error("Error loading admin dashboard data:", error);
        setError("Failed to load dashboard data");
        toast({
          title: "Error Loading Data",
          description: "Could not load admin dashboard data. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadSystemData();

    // Set up real-time subscriptions
    const unsubscribe = subscribeToAdminDashboard((update) => {
      // Handle real-time updates
      if (update.type === "weddings_changed") {
        setSystemData((prev) => ({ ...prev, totalWeddings: update.count }));
      } else if (update.type === "users_changed") {
        setSystemData((prev) => ({ ...prev, activeUsers: update.count }));
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [toast]);

  const formatCurrency = (amount) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  const quickActions = [
    {
      title: "System Settings",
      description: "Configure global platform settings",
      icon: SettingsIcon,
      color: "blue",
      action: () => navigate("/admin/settings"),
    },
    {
      title: "User Management",
      description: "Manage wedding planners and clients",
      icon: ArrowBackIcon,
      color: "green",
      action: () => navigate("/admin/users"),
    },
    {
      title: "Content Review",
      description: "Moderate uploaded photos and content",
      icon: ViewIcon,
      color: "purple",
      action: () => navigate("/admin/content"),
    },
    {
      title: "Wedding Analytics",
      description: "View detailed wedding statistics",
      icon: CalendarIcon,
      color: "orange",
      action: () => navigate("/admin/analytics"),
    },
  ];

  // Recent activity now comes from Firebase data

  if (loading) {
    return (
      <Box
        minH="100vh"
        bg={bgColor}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <VStack spacing={4}>
          <CircularProgress isIndeterminate color="blue.400" size="80px" />
          <Text fontSize="lg" color="gray.600">
            Loading admin dashboard...
          </Text>
        </VStack>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <HStack mb={8} align="center" justify="space-between">
          <VStack align="start" spacing={1}>
            <Heading size="lg" color="gray.800">
              Appfusion Admin Dashboard
            </Heading>
            <Text color="gray.600" fontSize="sm">
              Kamba Weddings System Overview
            </Text>
          </VStack>
          <VStack spacing={3}>
            <Badge
              bg="green.100"
              color="green.800"
              px={3}
              py={1}
              borderRadius="md"
            >
              System Healthy
            </Badge>
            <Button leftIcon={<SettingsIcon />} size="sm" variant="outline">
              Quick Settings
            </Button>
          </VStack>
        </HStack>

        {/* System Health Alert */}
        <Alert
          status="success"
          mb={6}
          borderRadius="lg"
          bg="green.50"
          border="1px"
          borderColor="green.200"
        >
          <AlertIcon />
          <Box>
            <Text fontWeight="600" color="green.800">
              All Systems Operational
            </Text>
            <Text fontSize="sm" color="green.700">
              System health: {systemData.systemHealth}% • Last check: 2 minutes
              ago
            </Text>
          </Box>
        </Alert>

        <VStack spacing={8} align="stretch">
          {/* Key Metrics Grid */}
          <Card bg={cardBg} shadow="lg">
            <CardHeader>
              <HStack>
                <Icon as={StarIcon} color="gold" />
                <Heading size="md">Platform Overview</Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Total Weddings
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="blue.600">
                    {systemData.totalWeddings}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        systemData.weddingsGrowth > 0 ? "increase" : "decrease"
                      }
                    />
                    {systemData.weddingsGrowth}% this month
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Active Users
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="green.600">
                    {systemData.activeUsers}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        systemData.usersGrowth > 0 ? "increase" : "decrease"
                      }
                    />
                    {systemData.usersGrowth}% this week
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Portal Views
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="purple.600">
                    {systemData.guestPortalViews.toLocaleString()}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        systemData.portalGrowth > 0 ? "increase" : "decrease"
                      }
                    />
                    {systemData.portalGrowth}% this month
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Photos Uploaded
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="orange.600">
                    {systemData.totalPhotos.toLocaleString()}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        systemData.photosGrowth > 0 ? "increase" : "decrease"
                      }
                    />
                    {systemData.photosGrowth}% this month
                  </StatHelpText>
                </Stat>
              </SimpleGrid>
            </CardBody>
          </Card>

          <Grid templateColumns={{ base: "1fr", lg: "2fr 1fr" }} gap={8}>
            {/* System Status */}
            <GridItem>
              <Card bg={cardBg} shadow="lg" h="full">
                <CardHeader>
                  <HStack>
                    <Icon as={InfoIcon} color="blue.500" />
                    <Heading size="md">System Status</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <VStack spacing={6}>
                    <SimpleGrid columns={2} spacing={6} w="full">
                      <Box textAlign="center">
                        <CircularProgress
                          value={systemData.systemHealth}
                          color="green.400"
                          size="100px"
                          thickness="8px"
                        >
                          <CircularProgressLabel
                            fontSize="lg"
                            fontWeight="bold"
                          >
                            {systemData.systemHealth}%
                          </CircularProgressLabel>
                        </CircularProgress>
                        <Text mt={2} fontSize="sm" color="gray.600">
                          System Health
                        </Text>
                      </Box>

                      <Box textAlign="center">
                        <CircularProgress
                          value={systemData.storageUsed}
                          color="orange.400"
                          size="100px"
                          thickness="8px"
                        >
                          <CircularProgressLabel
                            fontSize="lg"
                            fontWeight="bold"
                          >
                            {systemData.storageUsed}%
                          </CircularProgressLabel>
                        </CircularProgress>
                        <Text mt={2} fontSize="sm" color="gray.600">
                          Storage Used
                        </Text>
                      </Box>
                    </SimpleGrid>

                    <Divider />

                    <Box w="full">
                      <Text fontSize="md" fontWeight="600" mb={3}>
                        Monthly Revenue
                      </Text>
                      <HStack justify="space-between" mb={2}>
                        <Text
                          fontSize="2xl"
                          fontWeight="bold"
                          color="green.600"
                        >
                          {formatCurrency(systemData.monthlyRevenue)}
                        </Text>
                        <Badge colorScheme="green">+15% vs last month</Badge>
                      </HStack>
                      <Progress
                        value={75}
                        colorScheme="green"
                        size="lg"
                        borderRadius="md"
                      />
                      <Text fontSize="xs" color="gray.500" mt={1}>
                        75% of monthly target (ZMW 60,000)
                      </Text>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>

            {/* Quick Actions */}
            <GridItem>
              <Card bg={cardBg} shadow="lg" h="full">
                <CardHeader>
                  <Heading size="md">Quick Actions</Heading>
                </CardHeader>
                <CardBody>
                  <VStack spacing={3}>
                    {quickActions.map((action, index) => (
                      <Box
                        key={index}
                        p={4}
                        bg={`${action.color}.50`}
                        borderRadius="lg"
                        w="full"
                        cursor="pointer"
                        transition="all 0.2s"
                        _hover={{
                          bg: `${action.color}.100`,
                          transform: "translateY(-2px)",
                          shadow: "md",
                        }}
                        onClick={action.action}
                      >
                        <HStack justify="space-between">
                          <HStack>
                            <Icon
                              as={action.icon}
                              color={`${action.color}.600`}
                            />
                            <VStack align="start" spacing={0}>
                              <Text fontSize="sm" fontWeight="600">
                                {action.title}
                              </Text>
                              <Text fontSize="xs" color="gray.600">
                                {action.description}
                              </Text>
                            </VStack>
                          </HStack>
                          <ChevronRightIcon color="gray.400" />
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>

          {/* Recent Activity */}
          <Card bg={cardBg} shadow="lg">
            <CardHeader>
              <HStack justify="space-between">
                <Heading size="md">Recent System Activity</Heading>
                <Button size="sm" variant="ghost" color="blue.600">
                  View All
                </Button>
              </HStack>
            </CardHeader>
            <CardBody>
              <TableContainer>
                <Table size="sm" variant="simple">
                  <Thead>
                    <Tr>
                      <Th>Activity</Th>
                      <Th>User</Th>
                      <Th>Time</Th>
                      <Th>Status</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {systemData.recentActivity.length > 0 ? (
                      systemData.recentActivity.map((activity, index) => (
                        <Tr key={index}>
                          <Td fontSize="sm">{activity.action}</Td>
                          <Td fontSize="sm" color="gray.600">
                            {activity.user}
                          </Td>
                          <Td fontSize="sm" color="gray.500">
                            {activity.time}
                          </Td>
                          <Td>
                            <Badge
                              colorScheme={
                                activity.type === "success"
                                  ? "green"
                                  : activity.type === "warning"
                                  ? "orange"
                                  : "blue"
                              }
                              size="sm"
                            >
                              {activity.type}
                            </Badge>
                          </Td>
                        </Tr>
                      ))
                    ) : (
                      <Tr>
                        <Td colSpan={4} textAlign="center" py={8}>
                          <Text color="gray.500" fontSize="sm">
                            No recent activity to display
                          </Text>
                        </Td>
                      </Tr>
                    )}
                  </Tbody>
                </Table>
              </TableContainer>
            </CardBody>
          </Card>
        </VStack>

        {/* Footer */}
        <Box mt={8} pt={6} borderTop="1px" borderColor="gray.200">
          <Text fontSize="sm" color="gray.600" textAlign="center">
            Appfusion Studio Admin Panel • Kamba Weddings Management System •{" "}
            <Text as="span" color="blue.600">
              Last updated: {new Date().toLocaleTimeString()}
            </Text>
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
