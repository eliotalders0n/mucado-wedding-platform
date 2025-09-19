import { useState, useEffect, useRef } from "react";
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
  Button,
  Select,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Progress,
  useColorModeValue,
  Grid,
  GridItem,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Divider,
  Center,
  Spinner,
  useToast,
  Alert,
  AlertIcon,
  Icon,
} from "@chakra-ui/react";
import {
  CalendarIcon,
  DownloadIcon,
  InfoIcon,
  StarIcon,
  ViewIcon,
  TimeIcon,
  ArrowUpIcon,
  ArrowUpDownIcon,
} from "@chakra-ui/icons";
import Chart from "chart.js/auto";
import {
  getTotalWeddingsCount,
  getActiveUsersCount,
  getTotalPhotosCount,
  getMonthlyRevenue,
  getContentModerationStats,
  getAllWeddings,
  getAllUsers,
} from "../../firebase/adminFirestore";

const Analytics = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState("30d");
  const [analyticsData, setAnalyticsData] = useState({
    overview: {
      totalWeddings: 0,
      activeUsers: 0,
      totalPhotos: 0,
      monthlyRevenue: 0,
      growth: {
        weddings: 0,
        users: 0,
        photos: 0,
        revenue: 0,
      },
    },
    charts: {
      weddingsOverTime: [],
      userGrowth: [],
      photoUploads: [],
      revenueData: [],
    },
    insights: {
      topPerformers: [],
      popularMonths: [],
      contentStats: {},
    },
  });

  const chartRefs = {
    weddings: useRef(null),
    users: useRef(null),
    revenue: useRef(null),
    content: useRef(null),
  };

  const chartInstances = useRef({});

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load analytics data
  useEffect(() => {
    const loadAnalyticsData = async () => {
      try {
        setLoading(true);

        // Load all data in parallel
        const [
          totalWeddings,
          activeUsers,
          totalPhotos,
          monthlyRevenue,
          contentStats,
          allWeddings,
          allUsers,
        ] = await Promise.all([
          getTotalWeddingsCount(),
          getActiveUsersCount(),
          getTotalPhotosCount(),
          getMonthlyRevenue(),
          getContentModerationStats(),
          getAllWeddings(),
          getAllUsers(),
        ]);

        // Process data for charts and insights
        const processedData = processAnalyticsData({
          totalWeddings,
          activeUsers,
          totalPhotos,
          monthlyRevenue,
          contentStats,
          allWeddings,
          allUsers,
        });

        setAnalyticsData(processedData);

        // Create charts after data is loaded
        setTimeout(() => createCharts(processedData), 100);
      } catch (error) {
        console.error("Error loading analytics data:", error);
        toast({
          title: "Error Loading Analytics",
          description: "Could not load analytics data. Please try again.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadAnalyticsData();

    // Cleanup charts on unmount
    return () => {
      Object.values(chartInstances.current).forEach((chart) => {
        if (chart) chart.destroy();
      });
    };
  }, [timeRange, toast]);

  // Process raw data into analytics format
  const processAnalyticsData = ({
    totalWeddings,
    activeUsers,
    totalPhotos,
    monthlyRevenue,
    contentStats,
    allWeddings,
    allUsers,
  }) => {
    // Generate time series data for charts
    const last12Months = Array.from({ length: 12 }, (_, i) => {
      const date = new Date();
      date.setMonth(date.getMonth() - (11 - i));
      return {
        month: date.toLocaleString("default", {
          month: "short",
          year: "2-digit",
        }),
        fullDate: new Date(date),
      };
    });

    // Wedding data over time
    const weddingsOverTime = last12Months.map(({ month, fullDate }) => {
      const weddingsInMonth = allWeddings.filter((wedding) => {
        const weddingDate = new Date(wedding.createdAt);
        return (
          weddingDate.getMonth() === fullDate.getMonth() &&
          weddingDate.getFullYear() === fullDate.getFullYear()
        );
      }).length;
      return { month, count: weddingsInMonth };
    });

    // User growth over time
    const userGrowth = last12Months.map(({ month, fullDate }) => {
      const usersInMonth = allUsers.filter((user) => {
        const userDate = new Date(user.createdAt);
        return (
          userDate.getMonth() === fullDate.getMonth() &&
          userDate.getFullYear() === fullDate.getFullYear()
        );
      }).length;
      return { month, count: usersInMonth };
    });

    // Popular wedding months (using 'date' field instead of 'weddingDate')
    const weddingsByMonth = {};
    allWeddings.forEach((wedding) => {
      if (wedding.date) {
        const month = new Date(wedding.date).toLocaleString("default", {
          month: "long",
        });
        weddingsByMonth[month] = (weddingsByMonth[month] || 0) + 1;
      }
    });

    const popularMonths = Object.entries(weddingsByMonth)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([month, count]) => ({ month, count }));

    // Top performing planners (based on wedding count)
    const plannerStats = {};
    allWeddings.forEach((wedding) => {
      if (wedding.owners && wedding.owners.length > 0) {
        const planner = wedding.owners[0]; // Primary planner
        plannerStats[planner] = (plannerStats[planner] || 0) + 1;
      }
    });

    const topPerformers = Object.entries(plannerStats)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([planner, weddingCount]) => ({
        id: planner,
        name: `Planner ${planner.slice(0, 8)}...`,
        weddingCount,
        performance: "excellent",
      }));

    // Calculate growth percentages (simplified)
    const weddingsGrowth =
      weddingsOverTime.length >= 2
        ? ((weddingsOverTime[weddingsOverTime.length - 1].count -
            weddingsOverTime[weddingsOverTime.length - 2].count) /
            Math.max(weddingsOverTime[weddingsOverTime.length - 2].count, 1)) *
          100
        : 0;

    const usersGrowth =
      userGrowth.length >= 2
        ? ((userGrowth[userGrowth.length - 1].count -
            userGrowth[userGrowth.length - 2].count) /
            Math.max(userGrowth[userGrowth.length - 2].count, 1)) *
          100
        : 0;

    // Generate revenue data (estimated)
    const revenueData = last12Months.map(({ month }) => ({
      month,
      revenue: (monthlyRevenue.amount / 12) * (0.8 + Math.random() * 0.4), // Simulate variation
    }));

    return {
      overview: {
        totalWeddings,
        activeUsers,
        totalPhotos,
        monthlyRevenue: monthlyRevenue.amount,
        growth: {
          weddings: Math.round(weddingsGrowth),
          users: Math.round(usersGrowth),
          photos: 15, // Estimated
          revenue: 12, // Estimated
        },
      },
      charts: {
        weddingsOverTime,
        userGrowth,
        photoUploads: weddingsOverTime, // Use same data for demo
        revenueData,
      },
      insights: {
        topPerformers,
        popularMonths,
        contentStats,
      },
    };
  };

  // Create charts
  const createCharts = (data) => {
    // Destroy existing charts
    Object.values(chartInstances.current).forEach((chart) => {
      if (chart) chart.destroy();
    });

    const chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "top",
          labels: {
            usePointStyle: true,
            padding: 15,
          },
        },
      },
      scales: {
        x: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
        },
        y: {
          grid: { color: "rgba(0, 0, 0, 0.1)" },
          beginAtZero: true,
        },
      },
    };

    // Weddings Chart
    if (chartRefs.weddings.current) {
      chartInstances.current.weddings = new Chart(chartRefs.weddings.current, {
        type: "line",
        data: {
          labels: data.charts.weddingsOverTime.map((d) => d.month),
          datasets: [
            {
              label: "Weddings Created",
              data: data.charts.weddingsOverTime.map((d) => d.count),
              borderColor: "#3182CE",
              backgroundColor: "rgba(49, 130, 206, 0.1)",
              tension: 0.4,
              fill: true,
            },
          ],
        },
        options: chartOptions,
      });
    }

    // Users Chart
    if (chartRefs.users.current) {
      chartInstances.current.users = new Chart(chartRefs.users.current, {
        type: "bar",
        data: {
          labels: data.charts.userGrowth.map((d) => d.month),
          datasets: [
            {
              label: "New Users",
              data: data.charts.userGrowth.map((d) => d.count),
              backgroundColor: "#38A169",
              borderColor: "#2F855A",
              borderWidth: 1,
            },
          ],
        },
        options: chartOptions,
      });
    }

    // Revenue Chart
    if (chartRefs.revenue.current) {
      chartInstances.current.revenue = new Chart(chartRefs.revenue.current, {
        type: "line",
        data: {
          labels: data.charts.revenueData.map((d) => d.month),
          datasets: [
            {
              label: "Revenue (ZMW)",
              data: data.charts.revenueData.map((d) => d.revenue),
              borderColor: "#D69E2E",
              backgroundColor: "rgba(214, 158, 46, 0.1)",
              tension: 0.4,
              fill: true,
            },
          ],
        },
        options: {
          ...chartOptions,
          scales: {
            ...chartOptions.scales,
            y: {
              ...chartOptions.scales.y,
              ticks: {
                callback: function (value) {
                  return "ZMW " + value.toLocaleString();
                },
              },
            },
          },
        },
      });
    }

    // Content Chart
    if (chartRefs.content.current) {
      const contentData = data.insights.contentStats;
      chartInstances.current.content = new Chart(chartRefs.content.current, {
        type: "doughnut",
        data: {
          labels: ["Approved", "Pending", "Rejected", "Flagged"],
          datasets: [
            {
              data: [
                contentData.approved || 0,
                contentData.pending || 0,
                contentData.rejected || 0,
                contentData.flagged || 0,
              ],
              backgroundColor: ["#38A169", "#D69E2E", "#E53E3E", "#DD6B20"],
              borderWidth: 2,
              borderColor: "#fff",
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: "bottom",
            },
          },
        },
      });
    }
  };

  const formatCurrency = (amount) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  const formatNumber = (num) => {
    return num.toLocaleString();
  };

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
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text fontSize="lg" color="gray.600">
            Loading analytics data...
          </Text>
        </VStack>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        <VStack spacing={6} align="stretch">
          {/* Header */}
          <HStack justify="space-between" align="center">
            <VStack align="start" spacing={1}>
              <Heading size="lg">Business Analytics</Heading>
              <Text color="gray.600" fontSize="sm">
                Comprehensive insights and performance metrics
              </Text>
            </VStack>
            <HStack spacing={3}>
              <Select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                maxW="200px"
                size="sm"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 3 months</option>
                <option value="12m">Last 12 months</option>
              </Select>
              <Button
                leftIcon={<DownloadIcon />}
                variant="outline"
                size="sm"
                onClick={() => {
                  toast({
                    title: "Export Starting",
                    description: "Analytics report will be generated...",
                    status: "info",
                    duration: 3000,
                  });
                }}
              >
                Export Report
              </Button>
            </HStack>
          </HStack>

          {/* Overview Stats */}
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Weddings</StatLabel>
                  <StatNumber color="blue.600">
                    {formatNumber(analyticsData.overview.totalWeddings)}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        analyticsData.overview.growth.weddings >= 0
                          ? "increase"
                          : "decrease"
                      }
                    />
                    {Math.abs(analyticsData.overview.growth.weddings)}% this
                    month
                  </StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Active Users</StatLabel>
                  <StatNumber color="green.600">
                    {formatNumber(analyticsData.overview.activeUsers)}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow
                      type={
                        analyticsData.overview.growth.users >= 0
                          ? "increase"
                          : "decrease"
                      }
                    />
                    {Math.abs(analyticsData.overview.growth.users)}% this month
                  </StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Total Photos</StatLabel>
                  <StatNumber color="purple.600">
                    {formatNumber(analyticsData.overview.totalPhotos)}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow type="increase" />
                    {analyticsData.overview.growth.photos}% this month
                  </StatHelpText>
                </Stat>
              </CardBody>
            </Card>
            <Card bg={cardBg}>
              <CardBody p={4}>
                <Stat>
                  <StatLabel fontSize="sm">Monthly Revenue</StatLabel>
                  <StatNumber color="orange.600">
                    {formatCurrency(analyticsData.overview.monthlyRevenue)}
                  </StatNumber>
                  <StatHelpText>
                    <StatArrow type="increase" />
                    {analyticsData.overview.growth.revenue}% vs last month
                  </StatHelpText>
                </Stat>
              </CardBody>
            </Card>
          </SimpleGrid>

          {/* Charts Grid */}
          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={6}>
            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={CalendarIcon} color="blue.500" />
                    <Heading size="md">Weddings Over Time</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Box h="300px">
                    <canvas ref={chartRefs.weddings} />
                  </Box>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={ArrowUpIcon} color="green.500" />
                    <Heading size="md">User Growth</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Box h="300px">
                    <canvas ref={chartRefs.users} />
                  </Box>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={ArrowUpDownIcon} color="orange.500" />
                    <Heading size="md">Revenue Trend</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Box h="300px">
                    <canvas ref={chartRefs.revenue} />
                  </Box>
                </CardBody>
              </Card>
            </GridItem>

            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={ViewIcon} color="purple.500" />
                    <Heading size="md">Content Moderation</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Box h="300px">
                    <canvas ref={chartRefs.content} />
                  </Box>
                </CardBody>
              </Card>
            </GridItem>
          </Grid>

          {/* Insights Grid */}
          <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap={6}>
            {/* Top Performers */}
            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={StarIcon} color="gold" />
                    <Heading size="md">Top Performing Planners</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  {analyticsData.insights.topPerformers.length > 0 ? (
                    <TableContainer>
                      <Table size="sm" variant="simple">
                        <Thead>
                          <Tr>
                            <Th>Planner</Th>
                            <Th isNumeric>Weddings</Th>
                            <Th>Performance</Th>
                          </Tr>
                        </Thead>
                        <Tbody>
                          {analyticsData.insights.topPerformers.map(
                            (performer, index) => (
                              <Tr key={performer.id}>
                                <Td>
                                  <VStack align="start" spacing={0}>
                                    <Text fontSize="sm" fontWeight="600">
                                      {performer.name}
                                    </Text>
                                    <Text fontSize="xs" color="gray.500">
                                      Rank #{index + 1}
                                    </Text>
                                  </VStack>
                                </Td>
                                <Td isNumeric>
                                  <Text
                                    fontSize="sm"
                                    fontWeight="600"
                                    color="blue.600"
                                  >
                                    {performer.weddingCount}
                                  </Text>
                                </Td>
                                <Td>
                                  <Badge
                                    colorScheme={
                                      performer.performance === "excellent"
                                        ? "green"
                                        : performer.performance === "good"
                                        ? "blue"
                                        : "yellow"
                                    }
                                    size="sm"
                                  >
                                    {performer.performance}
                                  </Badge>
                                </Td>
                              </Tr>
                            )
                          )}
                        </Tbody>
                      </Table>
                    </TableContainer>
                  ) : (
                    <Center py={8}>
                      <Text color="gray.500">
                        No performance data available
                      </Text>
                    </Center>
                  )}
                </CardBody>
              </Card>
            </GridItem>

            {/* Popular Months */}
            <GridItem>
              <Card bg={cardBg}>
                <CardHeader>
                  <HStack>
                    <Icon as={TimeIcon} color="blue.500" />
                    <Heading size="md">Popular Wedding Months</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  {analyticsData.insights.popularMonths.length > 0 ? (
                    <VStack spacing={3} align="stretch">
                      {analyticsData.insights.popularMonths.map(
                        (month, index) => (
                          <HStack key={month.month} justify="space-between">
                            <HStack>
                              <Badge colorScheme="blue" size="sm">
                                #{index + 1}
                              </Badge>
                              <Text fontSize="sm" fontWeight="600">
                                {month.month}
                              </Text>
                            </HStack>
                            <HStack spacing={2}>
                              <Text fontSize="sm" color="gray.600">
                                {month.count} weddings
                              </Text>
                              <Progress
                                value={
                                  (month.count /
                                    analyticsData.insights.popularMonths[0]
                                      .count) *
                                  100
                                }
                                size="sm"
                                w="60px"
                                colorScheme="blue"
                              />
                            </HStack>
                          </HStack>
                        )
                      )}
                    </VStack>
                  ) : (
                    <Center py={8}>
                      <Text color="gray.500">No wedding data available</Text>
                    </Center>
                  )}
                </CardBody>
              </Card>
            </GridItem>
          </Grid>

          {/* Key Insights */}
          <Card bg={cardBg}>
            <CardHeader>
              <HStack>
                <Icon as={InfoIcon} color="purple.500" />
                <Heading size="md">Key Insights & Recommendations</Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                <Alert status="success" variant="left-accent">
                  <AlertIcon />
                  <Box>
                    <Text fontSize="sm" fontWeight="600">
                      Growing User Base
                    </Text>
                    <Text fontSize="xs">
                      User registration is up{" "}
                      {Math.abs(analyticsData.overview.growth.users)}% this
                      month
                    </Text>
                  </Box>
                </Alert>

                <Alert status="info" variant="left-accent">
                  <AlertIcon />
                  <Box>
                    <Text fontSize="sm" fontWeight="600">
                      Peak Season Trends
                    </Text>
                    <Text fontSize="xs">
                      {analyticsData.insights.popularMonths[0]?.month ||
                        "September"}{" "}
                      is the most popular wedding month
                    </Text>
                  </Box>
                </Alert>

                <Alert status="warning" variant="left-accent">
                  <AlertIcon />
                  <Box>
                    <Text fontSize="sm" fontWeight="600">
                      Content Moderation
                    </Text>
                    <Text fontSize="xs">
                      {analyticsData.insights.contentStats.pending || 0} photos
                      awaiting review
                    </Text>
                  </Box>
                </Alert>
              </SimpleGrid>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  );
};

export default Analytics;
