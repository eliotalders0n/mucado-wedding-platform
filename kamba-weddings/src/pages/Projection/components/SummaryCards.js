import React from "react";
import {
  SimpleGrid,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
} from "@chakra-ui/react";
import { formatCurrency, formatNum, formatPercent } from "../utils/formatters";

const SummaryCards = ({ projectionData, horizon }) => {
  return (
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
  );
};

export default SummaryCards;
