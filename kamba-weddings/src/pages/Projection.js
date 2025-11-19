import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  HStack,
  Badge,
  Button,
  Text,
  Grid,
  GridItem,
  VStack,
} from "@chakra-ui/react";
import { QuestionIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";
import LoginScreen from "./Projection/components/LoginScreen";
import SummaryCards from "./Projection/components/SummaryCards";
import ModelInputsCard from "./Projection/components/ModelInputsCard";
import FinancialChart from "./Projection/components/FinancialChart";
import DetailedProjectionTable from "./Projection/components/DetailedProjectionTable";
import { computeProjection } from "./Projection/utils/calculations";

const Projection = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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

  // Projection data
  const [projectionData, setProjectionData] = useState({
    rows: [],
    totalRevenue: 0,
    totalNet: 0,
  });

  const inputs = {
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
    marketVolatility,
    region,
    useHistoricalData,
  };

  const handleInputChange = (field, value) => {
    switch (field) {
      case "price":
        setPrice(value);
        break;
      case "startBookings":
        setStartBookings(value);
        break;
      case "growth":
        setGrowth(value);
        break;
      case "margin":
        setMargin(value);
        break;
      case "upsell":
        setUpsell(value);
        break;
      case "horizon":
        setHorizon(value);
        break;
      case "boostMonth":
        setBoostMonth(value);
        break;
      case "boostMag":
        setBoostMag(value);
        break;
      case "seasonality":
        setSeasonality(value);
        break;
      case "marketingBudget":
        setMarketingBudget(value);
        break;
      case "operatingCosts":
        setOperatingCosts(value);
        break;
      case "marketVolatility":
        setMarketVolatility(value);
        break;
      case "region":
        setRegion(value);
        break;
      case "useHistoricalData":
        setUseHistoricalData(value);
        break;
      default:
        break;
    }
  };

  const resetToDefaults = () => {
    setPrice(useHistoricalData ? 15000 : 3000);
    setStartBookings(5);
    setGrowth(useHistoricalData ? -2 : 10);
    setMargin(80);
    setUpsell(useHistoricalData ? 5000 : 0);
    setHorizon(2);
    setBoostMonth(0);
    setBoostMag(50);
    setSeasonality(useHistoricalData ? 25 : 0);
    setMarketingBudget(500);
    setOperatingCosts(1000);
    setMarketVolatility(0);
    setRegion("inland");
  };

  const downloadCSV = () => {
    const data = computeProjection(inputs);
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
      const data = computeProjection(inputs);
      setProjectionData(data);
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
    marketVolatility,
    region,
    useHistoricalData,
    isAuthenticated,
  ]);

  if (!isAuthenticated) {
    return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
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

        <SummaryCards projectionData={projectionData} horizon={horizon} />

        <Grid templateColumns={{ base: "1fr", lg: "1fr 2fr" }} gap={6}>
          <GridItem>
            <VStack spacing={4}>
              <ModelInputsCard
                inputs={inputs}
                onInputChange={handleInputChange}
                showAdvanced={showAdvanced}
                onToggleAdvanced={setShowAdvanced}
                onReset={resetToDefaults}
                onDownloadCSV={downloadCSV}
              />
            </VStack>
          </GridItem>

          <GridItem>
            <VStack spacing={6}>
              <FinancialChart
                projectionData={projectionData}
                chartType={chartType}
                onChartTypeChange={setChartType}
              />

              <DetailedProjectionTable projectionData={projectionData} />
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
