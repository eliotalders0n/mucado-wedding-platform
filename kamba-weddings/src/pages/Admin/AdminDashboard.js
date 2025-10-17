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
  getActiveWeddingsCount,
  getCompletedWeddingsCount,
  getTotalUsersCount,
  getCouplesCount,
  getTotalGuestsCount,
  getTotalPhotosCount,
  getQRScansCount,
  getRecentActivity,
  getStorageUsage,
  getMonthlyRevenue,
  getAnnualRevenue,
  calculateRevenueGrowth,
  getSystemHealth,
  getVendorStats,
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
  const [lastCheckTime, setLastCheckTime] = useState(null);
  const [, setUpdateTrigger] = useState(0); // Used to trigger re-renders for time updates
  const [systemData, setSystemData] = useState({
    // Core metrics from spec
    activeWeddings: 0,
    totalRegisteredUsers: 0,
    totalCouples: 0,
    totalGuests: 0,
    vendorStats: {
      active: 0,
      pending: 0,
      total: 0
    },
    revenueStats: {
      total: 0,
      monthly: 0,
      growth: 0
    },
    // Additional metrics
    totalPhotos: 0,
    storageUsed: 0,
    systemHealth: 95,
    recentActivity: [],
    qrScans: 0,
    completedWeddings: 0,
  });

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");

  // Format relative time for last check
  const getRelativeTime = (date) => {
    if (!date) return "Never";

    const now = new Date();
    const diffMs = now - date;
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);

    if (diffSecs < 60) return "Just now";
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;

    return date.toLocaleString();
  };

  // Load real Firebase data
  useEffect(() => {
    const loadSystemData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load all data in parallel for better performance according to spec
        const [
          activeWeddings,
          completedWeddings,
          totalUsers,
          totalCouples,
          totalGuests,
          vendorStats,
          totalPhotos,
          qrScans,
          recentActivity,
          storageUsage,
          monthlyRevenue,
          annualRevenue,
          revenueGrowth,
          systemHealth,
        ] = await Promise.all([
          getActiveWeddingsCount(),
          getCompletedWeddingsCount(),
          getTotalUsersCount(),
          getCouplesCount(),
          getTotalGuestsCount(),
          getVendorStats(),
          getTotalPhotosCount(),
          getQRScansCount(),
          getRecentActivity(),
          getStorageUsage(),
          getMonthlyRevenue(),
          getAnnualRevenue(),
          calculateRevenueGrowth(),
          getSystemHealth(),
        ]);

        setSystemData({
          activeWeddings,
          totalRegisteredUsers: totalUsers,
          totalCouples,
          totalGuests,
          vendorStats,
          revenueStats: {
            total: annualRevenue,
            monthly: monthlyRevenue.amount,
            growth: revenueGrowth
          },
          totalPhotos,
          storageUsed: storageUsage.percentage,
          systemHealth: systemHealth.score,
          recentActivity,
          qrScans,
          completedWeddings,
        });

        // Set the last check time to now
        setLastCheckTime(new Date());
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

  // Update displayed time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      // Force re-render to update relative time display
      setUpdateTrigger(prev => prev + 1);
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (amount) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  // Format storage percentage for human readability
  const formatStoragePercentage = (percentage) => {
    if (percentage < 0.1) return "< 0.1";
    if (percentage < 1) return percentage.toFixed(1);
    if (percentage < 10) return percentage.toFixed(1);
    return Math.round(percentage);
  };

  // Get system status based on health score
  const getSystemStatus = () => {
    const health = systemData.systemHealth;
    if (health >= 90) return { status: "success", badge: "System Healthy", message: "All Systems Operational" };
    if (health >= 70) return { status: "warning", badge: "System Fair", message: "Some Services May Be Degraded" };
    if (health >= 50) return { status: "warning", badge: "System Warning", message: "Multiple Services Experiencing Issues" };
    return { status: "error", badge: "System Critical", message: "Critical System Issues Detected" };
  };

  const quickActions = [
    {
      title: "User Management",
      description: "Manage wedding couples and accounts",
      icon: ArrowBackIcon,
      color: "blue",
      action: () => navigate("/admin/users"),
    },
    {
      title: "Vendor Management",
      description: "Approve vendors and manage marketplace",
      icon: ViewIcon,
      color: "green",
      action: () => navigate("/admin/vendors"),
    },
    {
      title: "Finance Management",
      description: "Revenue tracking and vendor payouts",
      icon: InfoIcon,
      color: "purple",
      action: () => navigate("/admin/finance"),
    },
    {
      title: "Content Review",
      description: "Moderate uploaded photos and content",
      icon: ViewIcon,
      color: "orange",
      action: () => navigate("/admin/content"),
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
              bg={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.100`}
              color={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.800`}
              px={3}
              py={1}
              borderRadius="md"
            >
              {getSystemStatus().badge}
            </Badge>
            <Button leftIcon={<SettingsIcon />} size="sm" variant="outline">
              Quick Settings
            </Button>
          </VStack>
        </HStack>

        {/* System Health Alert */}
        <Alert
          status={getSystemStatus().status}
          mb={6}
          borderRadius="lg"
          bg={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.50`}
          border="1px"
          borderColor={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.200`}
        >
          <AlertIcon />
          <Box>
            <Text fontWeight="600" color={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.800`}>
              {getSystemStatus().message}
            </Text>
            <Text fontSize="sm" color={`${getSystemStatus().status === 'error' ? 'red' : getSystemStatus().status === 'warning' ? 'orange' : 'green'}.700`}>
              System health: {systemData.systemHealth}% • Last check: {getRelativeTime(lastCheckTime)}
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
                    Active Weddings
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="blue.600">
                    {systemData.activeWeddings}
                  </StatNumber>
                  <StatHelpText>
                    <Text fontSize="xs" color="gray.500">
                      {systemData.completedWeddings} completed
                    </Text>
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Registered Users
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="green.600">
                    {systemData.totalRegisteredUsers?.toLocaleString()}
                  </StatNumber>
                  <StatHelpText>
                    <Text fontSize="xs" color="gray.500">
                      {systemData.totalCouples} couples, {systemData.totalGuests} guests
                    </Text>
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Active Vendors
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="purple.600">
                    {systemData.vendorStats?.active || 0}
                  </StatNumber>
                  <StatHelpText>
                    <Text fontSize="xs" color="orange.500">
                      {systemData.vendorStats?.pending || 0} pending approval
                    </Text>
                  </StatHelpText>
                </Stat>

                <Stat textAlign="center">
                  <StatLabel fontSize="sm" color="gray.600">
                    Monthly Revenue
                  </StatLabel>
                  <StatNumber fontSize="2xl" color="green.600">
                    {formatCurrency(systemData.revenueStats?.monthly || 0)}
                  </StatNumber>
                  <StatHelpText>
                    {(systemData.revenueStats?.growth || 0) !== 0 && (
                      <StatArrow type={(systemData.revenueStats?.growth || 0) >= 0 ? "increase" : "decrease"} />
                    )}
                    {systemData.revenueStats?.growth || 0}%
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
                            {formatStoragePercentage(systemData.storageUsed)}%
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
                        Revenue Summary
                      </Text>
                      <VStack spacing={3} align="stretch">
                        <HStack justify="space-between">
                          <Text fontSize="sm" color="gray.600">Monthly Revenue</Text>
                          <Text fontSize="lg" fontWeight="bold" color="green.600">
                            {formatCurrency(systemData.revenueStats?.monthly || 0)}
                          </Text>
                        </HStack>
                        <HStack justify="space-between">
                          <Text fontSize="sm" color="gray.600">Annual Projection</Text>
                          <Text fontSize="md" fontWeight="600" color="blue.600">
                            {formatCurrency(systemData.revenueStats?.total || 0)}
                          </Text>
                        </HStack>
                        <Progress
                          value={((systemData.revenueStats?.monthly || 0) / 60000) * 100}
                          colorScheme="green"
                          size="lg"
                          borderRadius="md"
                        />
                        <Text fontSize="xs" color="gray.500">
                          {(((systemData.revenueStats?.monthly || 0) / 60000) * 100).toFixed(1)}% of monthly target (ZMW 60,000)
                        </Text>
                      </VStack>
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
              Last updated: {lastCheckTime ? lastCheckTime.toLocaleTimeString() : 'Loading...'}
            </Text>
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
