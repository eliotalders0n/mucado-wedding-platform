import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  FormControl,
  FormLabel,
  NumberInput,
  NumberInputField,
  Select,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Text,
  Grid,
  GridItem,
  Input,
  InputGroup,
  InputRightElement,
  IconButton,
  Alert,
  AlertIcon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  Divider,
  Progress,
  Tooltip,
  SimpleGrid,
  useColorModeValue,
  Switch,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import {
  ViewIcon,
  ViewOffIcon,
  DownloadIcon,
  RepeatIcon,
  InfoIcon,
  QuestionIcon,
} from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import Chart from "chart.js/auto";

const Projection = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // Model inputs
  const [price, setPrice] = useState(3000);
  const [startBookings, setStartBookings] = useState(5);
  const [growth, setGrowth] = useState(10);
  const [margin, setMargin] = useState(80);
  const [upsell, setUpsell] = useState(0);
  const [horizon, setHorizon] = useState(2);
  const [boostMonth, setBoostMonth] = useState(0);
  const [boostMag, setBoostMag] = useState(50);

  // Advanced inputs
  const [seasonality, setSeasonality] = useState(0);
  const [marketingBudget, setMarketingBudget] = useState(500);
  const [operatingCosts, setOperatingCosts] = useState(1000);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [chartType, setChartType] = useState("dual");
  const [marketVolatility, setMarketVolatility] = useState(0);
  const [region, setRegion] = useState("inland");
  const [useHistoricalData, setUseHistoricalData] = useState(false);

  // Chart and data
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const [projectionData, setProjectionData] = useState({
    rows: [],
    totalRevenue: 0,
    totalNet: 0,
  });

  const handleLogin = () => {
    if (password === "Projector") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password");
    }
  };

  const formatNum = (x) => {
    return new Intl.NumberFormat("en-ZM", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(x));
  };

  const formatCurrency = (x) => {
    return `ZMW ${formatNum(x)}`;
  };

  const formatPercent = (x) => {
    return `${x.toFixed(1)}%`;
  };

  const computeProjection = () => {
    const months = horizon * 12;
    let bookings = startBookings;
    const rows = [];
    let totalRevenue = 0;
    let totalNet = 0;
    let totalOperatingCosts = 0;
    let totalMarketingCosts = 0;
    const monthlyGrowth = growth / 100;
    const marginPercent = margin / 100;
    const boostMagPercent = boostMag / 100;
    const monthlyMarketingCost = marketingBudget;
    const monthlyOperatingCost = operatingCosts;

    for (let m = 1; m <= months; m++) {
      let thisBookings = bookings;

      // Apply seasonality based on historical data (peak: Sep-Dec, secondary: Mar-Apr)
      let seasonalMultiplier = 1;
      if (seasonality > 0) {
        const monthInYear = ((m - 1) % 12) + 1;
        if (useHistoricalData) {
          // Historical data: Sep-Dec peak, Mar-Apr secondary
          if ([9, 10, 11, 12].includes(monthInYear)) {
            seasonalMultiplier = 1 + seasonality / 100; // Primary peak
          } else if ([3, 4].includes(monthInYear)) {
            seasonalMultiplier = 1 + (seasonality * 0.6) / 100; // Secondary peak
          } else if ([1, 2, 6, 7, 8].includes(monthInYear)) {
            seasonalMultiplier = 1 - seasonality / 200; // Lower months
          }
        } else {
          // Original assumption: Apr-Jun, Oct-Dec
          if ([4, 5, 6, 10, 11, 12].includes(monthInYear)) {
            seasonalMultiplier = 1 + seasonality / 100;
          } else if ([1, 2, 7, 8].includes(monthInYear)) {
            seasonalMultiplier = 1 - seasonality / 200;
          }
        }
      }

      thisBookings = Math.round(thisBookings * seasonalMultiplier);

      // Apply marketing boost
      if (boostMonth > 0 && m === boostMonth) {
        thisBookings = Math.round(thisBookings * (1 + boostMagPercent));
      }

      // Apply market volatility (economic disruptions, COVID-like events)
      if (marketVolatility > 0) {
        const volatilityImpact = Math.random() * (marketVolatility / 100);
        const isNegativeEvent = Math.random() < 0.3; // 30% chance of negative event
        thisBookings = Math.round(
          thisBookings *
            (isNegativeEvent
              ? 1 - volatilityImpact
              : 1 + volatilityImpact * 0.5)
        );
      }

      // Apply regional pricing adjustments
      let regionalPriceMultiplier = 1;
      if (region === "coastal") {
        regionalPriceMultiplier = 1.3; // 30% higher for coastal regions
      } else if (region === "premium") {
        regionalPriceMultiplier = 1.5; // 50% higher for premium markets
      }

      const adjustedPrice = price * regionalPriceMultiplier;
      const revenue = thisBookings * adjustedPrice;
      const upsellRevenue = thisBookings * upsell * regionalPriceMultiplier;
      const gross = revenue + upsellRevenue;
      const grossMargin = gross * marginPercent;
      const net = grossMargin - monthlyOperatingCost - monthlyMarketingCost;

      // Calculate additional metrics
      const avgRevenuePerWedding = thisBookings > 0 ? gross / thisBookings : 0;
      const costPerAcquisition =
        thisBookings > 0 ? monthlyMarketingCost / thisBookings : 0;
      const profitMargin = gross > 0 ? (net / gross) * 100 : 0;

      rows.push({
        month: m,
        bookings: thisBookings,
        revenue,
        upsellRevenue,
        gross,
        grossMargin,
        marketingCost: monthlyMarketingCost,
        operatingCost: monthlyOperatingCost,
        net,
        avgRevenuePerWedding,
        costPerAcquisition,
        profitMargin,
        cumulativeNet: 0, // Will be calculated after
      });

      totalRevenue += gross;
      totalNet += net;
      totalOperatingCosts += monthlyOperatingCost;
      totalMarketingCosts += monthlyMarketingCost;

      // Historical trend adjustment: declining market (-2.8% annually from data)
      let trendAdjustment = monthlyGrowth;
      if (useHistoricalData) {
        const historicalDecline = -0.028 / 12; // -2.8% annually = -0.23% monthly
        trendAdjustment = Math.max(-0.05, monthlyGrowth + historicalDecline); // Cap decline at -5% monthly
      }

      bookings = Math.max(0, bookings * (1 + trendAdjustment));
    }

    // Calculate cumulative net
    let cumulativeNet = 0;
    rows.forEach((row) => {
      cumulativeNet += row.net;
      row.cumulativeNet = cumulativeNet;
    });

    // Calculate summary metrics
    const totalBookings = rows.reduce((sum, row) => sum + row.bookings, 0);
    const avgBookingsPerMonth = totalBookings / months;
    const avgRevenuePerMonth = totalRevenue / months;
    const totalCosts = totalOperatingCosts + totalMarketingCosts;
    const netProfitMargin =
      totalRevenue > 0 ? (totalNet / totalRevenue) * 100 : 0;
    const breakEvenMonth = rows.findIndex((row) => row.cumulativeNet > 0) + 1;
    const roi =
      totalMarketingCosts > 0
        ? ((totalNet - totalMarketingCosts) / totalMarketingCosts) * 100
        : 0;

    return {
      rows,
      totalRevenue,
      totalNet,
      totalBookings,
      totalOperatingCosts,
      totalMarketingCosts,
      totalCosts,
      avgBookingsPerMonth,
      avgRevenuePerMonth,
      netProfitMargin,
      breakEvenMonth: breakEvenMonth > 0 ? breakEvenMonth : null,
      roi,
    };
  };

  const updateChart = (data) => {
    if (chartInstanceRef.current) {
      const labels = data.rows.map((r) => {
        const year = Math.ceil(r.month / 12);
        const monthInYear = ((r.month - 1) % 12) + 1;
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ];
        return `${monthNames[monthInYear - 1]} Y${year}`;
      });

      chartInstanceRef.current.data.labels = labels;

      if (chartType === "dual") {
        chartInstanceRef.current.data.datasets = [
          {
            label: "Bookings",
            data: data.rows.map((r) => r.bookings),
            tension: 0.3,
            fill: false,
            yAxisID: "y",
            borderColor: "#d4af37",
            backgroundColor: "rgba(212, 175, 55, 0.1)",
            pointBackgroundColor: "#d4af37",
            pointBorderColor: "#b8941f",
            pointRadius: 4,
            pointHoverRadius: 6,
          },
          {
            label: "Revenue (ZMW)",
            data: data.rows.map((r) => r.gross),
            tension: 0.3,
            fill: false,
            yAxisID: "y1",
            borderColor: "#000",
            backgroundColor: "rgba(0, 0, 0, 0.1)",
            pointBackgroundColor: "#000",
            pointBorderColor: "#333",
            pointRadius: 4,
            pointHoverRadius: 6,
          },
        ];
      } else if (chartType === "profit") {
        chartInstanceRef.current.data.datasets = [
          {
            label: "Monthly Net Profit",
            data: data.rows.map((r) => r.net),
            tension: 0.3,
            fill: true,
            backgroundColor: data.rows.map((r) =>
              r.net >= 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"
            ),
            borderColor: data.rows.map((r) =>
              r.net >= 0 ? "#22c55e" : "#ef4444"
            ),
            pointBackgroundColor: data.rows.map((r) =>
              r.net >= 0 ? "#22c55e" : "#ef4444"
            ),
            pointRadius: 5,
            pointHoverRadius: 7,
          },
          {
            label: "Cumulative Net Profit",
            data: data.rows.map((r) => r.cumulativeNet),
            tension: 0.3,
            fill: false,
            borderColor: "#8b5cf6",
            backgroundColor: "rgba(139, 92, 246, 0.1)",
            pointBackgroundColor: "#8b5cf6",
            pointRadius: 4,
            pointHoverRadius: 6,
            borderDash: [5, 5],
          },
        ];
      }

      chartInstanceRef.current.update("none");
    }
  };

  const resetToDefaults = () => {
    setPrice(useHistoricalData ? 15000 : 3000); // ZMW 15k for Zambian market
    setStartBookings(5);
    setGrowth(useHistoricalData ? -2 : 10); // Reflect historical decline
    setMargin(80);
    setUpsell(useHistoricalData ? 5000 : 0); // Typical upsell in Zambian market
    setHorizon(2);
    setBoostMonth(0);
    setBoostMag(50);
    setSeasonality(useHistoricalData ? 25 : 0); // 25% seasonality from data
    setMarketingBudget(500);
    setOperatingCosts(1000);
    setMarketVolatility(0);
    setRegion("inland");
  };

  const downloadCSV = () => {
    const data = computeProjection();
    const header = [
      "Month",
      "Bookings",
      "Base Revenue",
      "Upsell Revenue",
      "Gross Revenue",
      "Gross Margin",
      "Marketing Cost",
      "Operating Cost",
      "Net Profit",
      "Cumulative Net",
      "Avg Revenue/Wedding",
      "Cost Per Acquisition",
      "Profit Margin %",
    ];
    const rows = data.rows.map((r) => [
      r.month,
      r.bookings,
      r.revenue,
      r.upsellRevenue,
      r.gross,
      r.grossMargin,
      r.marketingCost,
      r.operatingCost,
      r.net,
      r.cumulativeNet,
      r.avgRevenuePerWedding.toFixed(2),
      r.costPerAcquisition.toFixed(2),
      r.profitMargin.toFixed(2),
    ]);

    // Add summary row
    rows.push([]);
    rows.push(["SUMMARY"]);
    rows.push(["Total Revenue", "", "", "", data.totalRevenue]);
    rows.push(["Total Net Profit", "", "", "", data.totalNet]);
    rows.push(["Total Bookings", data.totalBookings]);
    rows.push(["Avg Bookings/Month", data.avgBookingsPerMonth.toFixed(1)]);
    rows.push(["Net Profit Margin %", data.netProfitMargin.toFixed(2)]);
    rows.push(["Break Even Month", data.breakEvenMonth || "N/A"]);
    rows.push(["Marketing ROI %", data.roi.toFixed(2)]);

    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kamba-projection-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (isAuthenticated) {
      const data = computeProjection();
      setProjectionData(data);
      updateChart(data);
    }
  }, [
    price,
    startBookings,
    growth,
    margin,
    upsell,
    horizon,
    boostMonth,
    boostMag,
    seasonality,
    marketingBudget,
    operatingCosts,
    chartType,
    isAuthenticated,
  ]);

  useEffect(() => {
    if (isAuthenticated && chartRef.current && !chartInstanceRef.current) {
      const ctx = chartRef.current;
      chartInstanceRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels: [],
          datasets: [],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            title: {
              display: true,
              text: "Business Projection Analysis",
              font: { size: 16, weight: "bold" },
            },
            legend: {
              position: "top",
              labels: {
                usePointStyle: true,
                padding: 20,
              },
            },
            tooltip: {
              mode: "index",
              intersect: false,
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              titleColor: "#fff",
              bodyColor: "#fff",
              borderColor: "#d4af37",
              borderWidth: 1,
              callbacks: {
                label: function (context) {
                  let label = context.dataset.label || "";
                  if (label) {
                    label += ": ";
                  }
                  if (context.parsed.y !== null) {
                    if (label.includes("Revenue") || label.includes("Profit")) {
                      label += "ZMW " + formatNum(context.parsed.y);
                    } else {
                      label += formatNum(context.parsed.y);
                    }
                  }
                  return label;
                },
              },
            },
          },
          scales: {
            x: {
              display: true,
              title: {
                display: true,
                text: "Timeline",
                font: { weight: "bold" },
              },
              grid: {
                color: "rgba(0, 0, 0, 0.1)",
              },
            },
            y: {
              type: "linear",
              display: true,
              position: "left",
              title: {
                display: true,
                text: chartType === "dual" ? "Bookings" : "Amount (ZMW)",
                font: { weight: "bold" },
              },
              grid: {
                color: "rgba(0, 0, 0, 0.1)",
              },
              ticks: {
                callback: function (value) {
                  return chartType === "dual"
                    ? formatNum(value)
                    : formatCurrency(value);
                },
              },
            },
            y1: {
              type: "linear",
              display: chartType === "dual",
              position: "right",
              title: {
                display: true,
                text: "Revenue (ZMW)",
                font: { weight: "bold" },
              },
              grid: {
                drawOnChartArea: false,
              },
              ticks: {
                callback: function (value) {
                  return formatCurrency(value);
                },
              },
            },
          },
          interaction: {
            mode: "index",
            intersect: false,
          },
          animation: {
            duration: 1000,
            easing: "easeInOutQuart",
          },
        },
      });
    }

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [isAuthenticated, chartType]);

  if (!isAuthenticated) {
    return (
      <Box
        minH="100vh"
        bg="gray.50"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <Card maxW="md" w="full">
          <CardBody>
            <VStack spacing={6}>
              <Heading size="lg" textAlign="center">
                Kamba Weddings
              </Heading>
              <Text textAlign="center" color="gray.600">
                Projection Tool Access
              </Text>

              {error && (
                <Alert status="error">
                  <AlertIcon />
                  {error}
                </Alert>
              )}

              <FormControl>
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    placeholder="Enter password"
                  />
                  <InputRightElement>
                    <IconButton
                      variant="ghost"
                      icon={showPassword ? <ViewOffIcon /> : <ViewIcon />}
                      onClick={() => setShowPassword(!showPassword)}
                      size="sm"
                    />
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <Button
                colorScheme="black"
                bg="black"
                _hover={{ bg: "gray.800" }}
                w="full"
                onClick={handleLogin}
              >
                Access Tool
              </Button>
            </VStack>
          </CardBody>
        </Card>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg="gray.50" p={6}>
      <Container maxW="7xl">
        <HStack mb={6} align="center" justify="space-between">
          <HStack>
            <Heading size="lg">Kamba Weddings — Projection Tool</Heading>
            <Badge bg="#eef2ff" color="#3730a3" px={3} py={1} borderRadius="md">
              Interactive financial & bookings model
            </Badge>
          </HStack>
          <Button
            leftIcon={<QuestionIcon />}
            variant="outline"
            size="sm"
            onClick={() => navigate("/projection-guide")}
            colorScheme="blue"
          >
            How to Use
          </Button>
        </HStack>

        {/* Summary Cards */}
        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
          <Card bg="gradient-to-r from-yellow-400 to-yellow-600" color="black">
            <CardBody p={4}>
              <Stat>
                <StatLabel fontSize="sm">Total Revenue</StatLabel>
                <StatNumber fontSize="lg">
                  {formatCurrency(projectionData.totalRevenue || 0)}
                </StatNumber>
                <StatHelpText mb={0}>{horizon} year projection</StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="gradient-to-r from-green-400 to-green-600" color="black">
            <CardBody p={4}>
              <Stat>
                <StatLabel fontSize="sm">Net Profit</StatLabel>
                <StatNumber fontSize="lg">
                  {formatCurrency(projectionData.totalNet || 0)}
                </StatNumber>
                <StatHelpText mb={0}>
                  {projectionData.netProfitMargin ? (
                    <>
                      <StatArrow
                        type={
                          projectionData.netProfitMargin > 0
                            ? "increase"
                            : "decrease"
                        }
                      />
                      {formatPercent(projectionData.netProfitMargin)}
                    </>
                  ) : (
                    "0%"
                  )}
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="gradient-to-r from-blue-400 to-blue-600" color="black">
            <CardBody p={4}>
              <Stat>
                <StatLabel fontSize="sm">Total Bookings</StatLabel>
                <StatNumber fontSize="lg">
                  {formatNum(projectionData.totalBookings || 0)}
                </StatNumber>
                <StatHelpText mb={0}>
                  {formatNum(projectionData.avgBookingsPerMonth || 0)}/month avg
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg="gradient-to-r from-purple-400 to-purple-600" color="black">
            <CardBody p={4}>
              <Stat>
                <StatLabel fontSize="sm">Break Even</StatLabel>
                <StatNumber fontSize="lg">
                  {projectionData.breakEvenMonth
                    ? `M${projectionData.breakEvenMonth}`
                    : "N/A"}
                </StatNumber>
                <StatHelpText mb={0}>
                  ROI: {formatPercent(projectionData.roi || 0)}
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 2fr" }} gap={6}>
          <GridItem>
            <VStack spacing={4}>
              <Card w="full">
                <CardHeader>
                  <HStack justify="space-between">
                    <Heading size="md">Model Inputs</Heading>
                    <HStack>
                      <Text fontSize="sm">Advanced</Text>
                      <Switch
                        isChecked={showAdvanced}
                        onChange={(e) => setShowAdvanced(e.target.checked)}
                        colorScheme="yellow"
                      />
                    </HStack>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Tabs variant="soft-rounded" colorScheme="yellow">
                    <TabList mb={4}>
                      <Tab fontSize="sm">Basic</Tab>
                      <Tab fontSize="sm">Growth</Tab>
                      {showAdvanced && <Tab fontSize="sm">Advanced</Tab>}
                    </TabList>

                    <TabPanels>
                      <TabPanel p={0}>
                        <VStack spacing={4}>
                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              <HStack>
                                <Text>Price per wedding (ZMW)</Text>
                                <Tooltip label="Base fee charged to couples">
                                  <InfoIcon boxSize={3} color="gray.400" />
                                </Tooltip>
                              </HStack>
                            </FormLabel>
                            <NumberInput
                              value={price}
                              onChange={(_, value) => setPrice(value || 0)}
                              min={0}
                            >
                              <NumberInputField />
                            </NumberInput>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Starting bookings / month
                            </FormLabel>
                            <NumberInput
                              value={startBookings}
                              onChange={(_, value) =>
                                setStartBookings(value || 0)
                              }
                              min={0}
                            >
                              <NumberInputField />
                            </NumberInput>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Gross margin (%)
                            </FormLabel>
                            <Slider
                              value={margin}
                              onChange={setMargin}
                              min={0}
                              max={100}
                              step={5}
                              colorScheme="yellow"
                            >
                              <SliderMark value={0} fontSize="xs" mt={1}>
                                0%
                              </SliderMark>
                              <SliderMark
                                value={50}
                                fontSize="xs"
                                mt={1}
                                ml={-2}
                              >
                                50%
                              </SliderMark>
                              <SliderMark
                                value={100}
                                fontSize="xs"
                                mt={1}
                                ml={-4}
                              >
                                100%
                              </SliderMark>
                              <SliderMark
                                value={margin}
                                textAlign="center"
                                bg="yellow.500"
                                color="white"
                                mt="-10"
                                ml="-5"
                                w="10"
                                fontSize="sm"
                                borderRadius="md"
                              >
                                {margin}%
                              </SliderMark>
                              <SliderTrack>
                                <SliderFilledTrack bg="yellow.400" />
                              </SliderTrack>
                              <SliderThumb />
                            </Slider>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Premium upsell per wedding (ZMW)
                            </FormLabel>
                            <NumberInput
                              value={upsell}
                              onChange={(_, value) => setUpsell(value || 0)}
                              min={0}
                            >
                              <NumberInputField />
                            </NumberInput>
                          </FormControl>
                        </VStack>
                      </TabPanel>

                      <TabPanel p={0}>
                        <VStack spacing={4}>
                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Monthly growth (%)
                            </FormLabel>
                            <NumberInput
                              value={growth}
                              onChange={(_, value) => setGrowth(value || 0)}
                              step={0.1}
                            >
                              <NumberInputField />
                            </NumberInput>
                            <Text fontSize="xs" color="gray.600">
                              Expected growth rate month-over-month
                            </Text>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Projection horizon
                            </FormLabel>
                            <Select
                              value={horizon}
                              onChange={(e) =>
                                setHorizon(Number(e.target.value))
                              }
                            >
                              <option value={1}>1 year</option>
                              <option value={2}>2 years</option>
                              <option value={3}>3 years</option>
                              <option value={5}>5 years</option>
                            </Select>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Marketing boost month
                            </FormLabel>
                            <NumberInput
                              value={boostMonth}
                              onChange={(_, value) => setBoostMonth(value || 0)}
                              min={0}
                              max={horizon * 12}
                            >
                              <NumberInputField />
                            </NumberInput>
                            <Text fontSize="xs" color="gray.600">
                              Month for special marketing campaign (0 = none)
                            </Text>
                          </FormControl>

                          <FormControl>
                            <FormLabel fontWeight="600" fontSize="sm">
                              Boost magnitude (%)
                            </FormLabel>
                            <NumberInput
                              value={boostMag}
                              onChange={(_, value) => setBoostMag(value || 0)}
                            >
                              <NumberInputField />
                            </NumberInput>
                          </FormControl>
                        </VStack>
                      </TabPanel>

                      {showAdvanced && (
                        <TabPanel p={0}>
                          <VStack spacing={4}>
                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                <HStack>
                                  <Text>Use Historical Data</Text>
                                  <Tooltip label="Apply real wedding industry trends from 2014-2023">
                                    <InfoIcon boxSize={3} color="gray.400" />
                                  </Tooltip>
                                </HStack>
                              </FormLabel>
                              <Switch
                                isChecked={useHistoricalData}
                                onChange={(e) =>
                                  setUseHistoricalData(e.target.checked)
                                }
                                colorScheme="blue"
                              />
                              <Text fontSize="xs" color="gray.600">
                                Enables declining market trends, accurate
                                seasonality
                              </Text>
                            </FormControl>

                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                Seasonality impact (%)
                              </FormLabel>
                              <NumberInput
                                value={seasonality}
                                onChange={(_, value) =>
                                  setSeasonality(value || 0)
                                }
                                min={0}
                                max={50}
                              >
                                <NumberInputField />
                              </NumberInput>
                              <Text fontSize="xs" color="gray.600">
                                {useHistoricalData
                                  ? "Peak: Sep-Dec (25%), Secondary: Mar-Apr"
                                  : "Original assumption: Apr-Jun, Oct-Dec"}
                              </Text>
                            </FormControl>

                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                Market Volatility (%)
                              </FormLabel>
                              <NumberInput
                                value={marketVolatility}
                                onChange={(_, value) =>
                                  setMarketVolatility(value || 0)
                                }
                                min={0}
                                max={50}
                              >
                                <NumberInputField />
                              </NumberInput>
                              <Text fontSize="xs" color="gray.600">
                                Economic disruptions, pandemic-like events
                              </Text>
                            </FormControl>

                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                Regional Market
                              </FormLabel>
                              <Select
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                              >
                                <option value="inland">
                                  Lusaka (Inland) (ZMW200k-ZMW300k avg)
                                </option>
                                <option value="coastal">
                                  Siavonga (Coastal) (+30% premium)
                                </option>
                                <option value="premium">
                                  Livingstone (Premium) (+50%)
                                </option>
                              </Select>
                              <Text fontSize="xs" color="gray.600">
                                Based on 2024 South African wedding cost data
                              </Text>
                            </FormControl>

                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                Monthly marketing budget (ZMW)
                              </FormLabel>
                              <NumberInput
                                value={marketingBudget}
                                onChange={(_, value) =>
                                  setMarketingBudget(value || 0)
                                }
                                min={0}
                              >
                                <NumberInputField />
                              </NumberInput>
                            </FormControl>

                            <FormControl>
                              <FormLabel fontWeight="600" fontSize="sm">
                                Monthly operating costs (ZMW)
                              </FormLabel>
                              <NumberInput
                                value={operatingCosts}
                                onChange={(_, value) =>
                                  setOperatingCosts(value || 0)
                                }
                                min={0}
                              >
                                <NumberInputField />
                              </NumberInput>
                              <Text fontSize="xs" color="gray.600">
                                Rent, salaries, utilities, etc.
                              </Text>
                            </FormControl>
                          </VStack>
                        </TabPanel>
                      )}
                    </TabPanels>
                  </Tabs>

                  <Divider my={4} />

                  <HStack spacing={2}>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={resetToDefaults}
                      leftIcon={<RepeatIcon />}
                      flex={1}
                    >
                      Reset
                    </Button>
                    <Button
                      colorScheme="blue"
                      size="sm"
                      onClick={downloadCSV}
                      leftIcon={<DownloadIcon />}
                      flex={1}
                    >
                      Export
                    </Button>
                  </HStack>
                </CardBody>
              </Card>
            </VStack>
          </GridItem>

          <GridItem>
            <VStack spacing={6}>
              <Card w="full">
                <CardHeader>
                  <HStack justify="space-between" align="center">
                    <Heading size="md">Financial Analysis</Heading>
                    <HStack>
                      <Button
                        size="xs"
                        variant={chartType === "dual" ? "solid" : "outline"}
                        colorScheme="blue"
                        onClick={() => setChartType("dual")}
                      >
                        Revenue & Bookings
                      </Button>
                      <Button
                        size="xs"
                        variant={chartType === "profit" ? "solid" : "outline"}
                        colorScheme="green"
                        onClick={() => setChartType("profit")}
                      >
                        Profit Analysis
                      </Button>
                    </HStack>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Box h="400px" position="relative">
                    <canvas
                      ref={chartRef}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </Box>

                  {/* Chart Insights */}
                  <Box mt={4} p={3} bg="gray.50" borderRadius="md">
                    <Text fontSize="sm" fontWeight="600" mb={2}>
                      Key Insights:
                    </Text>
                    <VStack align="start" spacing={1}>
                      {projectionData.breakEvenMonth && (
                        <Text fontSize="xs" color="green.600">
                          • Break-even achieved in month{" "}
                          {projectionData.breakEvenMonth}
                        </Text>
                      )}
                      {projectionData.roi > 0 && (
                        <Text fontSize="xs" color="blue.600">
                          • Marketing ROI: {formatPercent(projectionData.roi)}
                        </Text>
                      )}
                      <Text fontSize="xs" color="gray.600">
                        • Average revenue per wedding:{" "}
                        {formatCurrency(
                          (projectionData.totalRevenue || 0) /
                            Math.max(projectionData.totalBookings || 1, 1)
                        )}
                      </Text>
                    </VStack>
                  </Box>
                </CardBody>
              </Card>

              <Card w="full">
                <CardHeader>
                  <HStack justify="space-between">
                    <Heading size="md">Detailed Projection</Heading>
                    <Badge colorScheme="blue">
                      {projectionData.rows?.length || 0} months
                    </Badge>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <TableContainer
                    maxH="350px"
                    overflowY="auto"
                    border="1px"
                    borderColor="gray.200"
                    borderRadius="md"
                  >
                    <Table size="xs" variant="striped">
                      <Thead position="sticky" top={0} bg="gray.100" zIndex={1}>
                        <Tr>
                          <Th fontSize="xs" p={2}>
                            Period
                          </Th>
                          <Th fontSize="xs" p={2} isNumeric>
                            Bookings
                          </Th>
                          <Th fontSize="xs" p={2} isNumeric>
                            Revenue
                          </Th>
                          <Th fontSize="xs" p={2} isNumeric>
                            Costs
                          </Th>
                          <Th fontSize="xs" p={2} isNumeric>
                            Net
                          </Th>
                          <Th fontSize="xs" p={2} isNumeric>
                            Cumulative
                          </Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {projectionData.rows.map((row) => {
                          const year = Math.ceil(row.month / 12);
                          const monthInYear = ((row.month - 1) % 12) + 1;
                          const monthNames = [
                            "Jan",
                            "Feb",
                            "Mar",
                            "Apr",
                            "May",
                            "Jun",
                            "Jul",
                            "Aug",
                            "Sep",
                            "Oct",
                            "Nov",
                            "Dec",
                          ];
                          return (
                            <Tr key={row.month}>
                              <Td fontSize="xs" p={2} fontWeight="500">
                                {monthNames[monthInYear - 1]} Y{year}
                              </Td>
                              <Td fontSize="xs" p={2} isNumeric>
                                {formatNum(row.bookings)}
                              </Td>
                              <Td
                                fontSize="xs"
                                p={2}
                                isNumeric
                                color="blue.600"
                              >
                                {formatNum(row.gross)}
                              </Td>
                              <Td fontSize="xs" p={2} isNumeric color="red.500">
                                {formatNum(
                                  row.marketingCost + row.operatingCost
                                )}
                              </Td>
                              <Td
                                fontSize="xs"
                                p={2}
                                isNumeric
                                color={row.net >= 0 ? "green.600" : "red.500"}
                                fontWeight="600"
                              >
                                {formatNum(row.net)}
                              </Td>
                              <Td
                                fontSize="xs"
                                p={2}
                                isNumeric
                                color={
                                  row.cumulativeNet >= 0
                                    ? "green.600"
                                    : "red.500"
                                }
                              >
                                {formatNum(row.cumulativeNet)}
                              </Td>
                            </Tr>
                          );
                        })}
                      </Tbody>
                    </Table>
                  </TableContainer>

                  {/* Summary Statistics */}
                  <SimpleGrid
                    columns={3}
                    spacing={4}
                    mt={4}
                    p={3}
                    bg="gray.50"
                    borderRadius="md"
                  >
                    <Box textAlign="center">
                      <Text fontSize="lg" fontWeight="bold" color="blue.600">
                        {formatCurrency(projectionData.totalRevenue || 0)}
                      </Text>
                      <Text fontSize="xs" color="gray.600">
                        Total Revenue
                      </Text>
                    </Box>
                    <Box textAlign="center">
                      <Text fontSize="lg" fontWeight="bold" color="red.500">
                        {formatCurrency(
                          (projectionData.totalOperatingCosts || 0) +
                            (projectionData.totalMarketingCosts || 0)
                        )}
                      </Text>
                      <Text fontSize="xs" color="gray.600">
                        Total Costs
                      </Text>
                    </Box>
                    <Box textAlign="center">
                      <Text
                        fontSize="lg"
                        fontWeight="bold"
                        color={
                          projectionData.totalNet >= 0 ? "green.600" : "red.500"
                        }
                      >
                        {formatCurrency(projectionData.totalNet || 0)}
                      </Text>
                      <Text fontSize="xs" color="gray.600">
                        Net Profit
                      </Text>
                      <Progress
                        value={Math.max(
                          0,
                          Math.min(
                            100,
                            ((projectionData.totalNet || 0) /
                              (projectionData.totalRevenue || 1)) *
                              100
                          )
                        )}
                        colorScheme={
                          projectionData.totalNet >= 0 ? "green" : "red"
                        }
                        size="sm"
                        mt={1}
                      />
                    </Box>
                  </SimpleGrid>
                </CardBody>
              </Card>
            </VStack>
          </GridItem>
        </Grid>

        <Text mt={4} fontSize="sm" color="gray.600" textAlign="center">
          Tip: change any input — the chart & table update instantly. Save the
          file and open locally for offline use.
        </Text>
      </Container>
    </Box>
  );
};

export default Projection;
