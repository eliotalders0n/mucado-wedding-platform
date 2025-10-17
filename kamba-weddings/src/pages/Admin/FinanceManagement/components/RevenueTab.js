import {
  TabPanel,
  SimpleGrid,
  Card,
  CardHeader,
  Heading,
  CardBody,
  VStack,
  Box,
  HStack,
  Text,
  Progress,
  useColorModeValue,
} from "@chakra-ui/react";
import { formatCurrency } from "../utils";

import MonthlyTrendsChart from "./MonthlyTrendsChart";

const RevenueTab = ({ revenueBreakdown, financeStats, transactions }) => {
  const cardBg = useColorModeValue("white", "gray.800");

  const processChartData = () => {
    const months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const monthlyData = months.map((month) => ({
      label: month,
      revenue: 0,
      expenses: 0,
    }));

    transactions.forEach((transaction) => {
      const month = new Date(transaction.date).getMonth();
      if (transaction.type === "income") {
        monthlyData[month].revenue += transaction.amount;
      } else {
        monthlyData[month].expenses += transaction.amount;
      }
    });

    return monthlyData;
  };

  return (
    <TabPanel px={0}>
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
        <Card bg={cardBg}>
          <CardHeader>
            <Heading size="md">Revenue by Source</Heading>
          </CardHeader>
          <CardBody>
            <VStack spacing={4}>
              {revenueBreakdown.map((item, index) => (
                <Box key={index} w="full">
                  <HStack justify="space-between" mb={2}>
                    <Text fontSize="sm" fontWeight="500">
                      {item.source}
                    </Text>
                    <Text fontSize="sm" fontWeight="600">
                      {formatCurrency(item.amount)}
                    </Text>
                  </HStack>
                  <Progress
                    value={(item.amount / financeStats.totalRevenue) * 100}
                    colorScheme="blue"
                    size="sm"
                    borderRadius="md"
                  />
                  <Text fontSize="xs" color="gray.600" mt={1}>
                    {(
                      (item.amount / financeStats.totalRevenue) *
                      100
                    ).toFixed(1)}
                    % of total
                  </Text>
                </Box>
              ))}
            </VStack>
          </CardBody>
        </Card>

        <Card bg={cardBg}>
          <CardHeader>
            <Heading size="md">Monthly Trends</Heading>
          </CardHeader>
          <CardBody>
            <MonthlyTrendsChart data={processChartData()} />
          </CardBody>
        </Card>
      </SimpleGrid>
    </TabPanel>
  );
};

export default RevenueTab;
