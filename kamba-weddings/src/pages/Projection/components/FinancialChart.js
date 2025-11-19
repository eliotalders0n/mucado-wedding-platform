import React, { useRef, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardBody,
  Box,
  HStack,
  VStack,
  Heading,
  Button,
  Text,
} from "@chakra-ui/react";
import Chart from "chart.js/auto";
import { formatNum, formatCurrency, formatPercent } from "../utils/formatters";

const FinancialChart = ({ projectionData, chartType, onChartTypeChange }) => {
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  useEffect(() => {
    if (chartRef.current && !chartInstanceRef.current) {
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
  }, [chartType]);

  useEffect(() => {
    if (chartInstanceRef.current && projectionData.rows.length > 0) {
      const labels = projectionData.rows.map((r) => {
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
            data: projectionData.rows.map((r) => r.bookings),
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
            data: projectionData.rows.map((r) => r.gross),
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
            data: projectionData.rows.map((r) => r.net),
            tension: 0.3,
            fill: true,
            backgroundColor: projectionData.rows.map((r) =>
              r.net >= 0 ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)"
            ),
            borderColor: projectionData.rows.map((r) =>
              r.net >= 0 ? "#22c55e" : "#ef4444"
            ),
            pointBackgroundColor: projectionData.rows.map((r) =>
              r.net >= 0 ? "#22c55e" : "#ef4444"
            ),
            pointRadius: 5,
            pointHoverRadius: 7,
          },
          {
            label: "Cumulative Net Profit",
            data: projectionData.rows.map((r) => r.cumulativeNet),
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
  }, [projectionData, chartType]);

  return (
    <Card w="full">
      <CardHeader>
        <HStack justify="space-between" align="center">
          <Heading size="md">Financial Analysis</Heading>
          <HStack>
            <Button
              size="xs"
              variant={chartType === "dual" ? "solid" : "outline"}
              colorScheme="blue"
              onClick={() => onChartTypeChange("dual")}
            >
              Revenue & Bookings
            </Button>
            <Button
              size="xs"
              variant={chartType === "profit" ? "solid" : "outline"}
              colorScheme="green"
              onClick={() => onChartTypeChange("profit")}
            >
              Profit Analysis
            </Button>
          </HStack>
        </HStack>
      </CardHeader>
      <CardBody>
        <Box h="400px" position="relative">
          <canvas ref={chartRef} style={{ width: "100%", height: "100%" }} />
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
  );
};

export default FinancialChart;
