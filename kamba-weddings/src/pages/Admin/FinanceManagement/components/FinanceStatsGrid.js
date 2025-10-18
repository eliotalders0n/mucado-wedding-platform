import {
  SimpleGrid,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
} from "@chakra-ui/react";
import { formatCurrency } from "../utils";

const FinanceStatsGrid = ({ financeStats }) => {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <SimpleGrid columns={{ base: 2, md: 3, lg: 6 }} spacing={4} mb={6}>
      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">Total Revenue</StatLabel>
            <StatNumber fontSize="lg" color="green.600">
              {formatCurrency(financeStats.totalRevenue)}
            </StatNumber>
            <StatHelpText>
              <StatArrow type="increase" />
              {financeStats.revenueGrowth}%
            </StatHelpText>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">This Month</StatLabel>
            <StatNumber fontSize="lg" color="blue.600">
              {formatCurrency(financeStats.monthlyRevenue)}
            </StatNumber>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">Pending Payouts</StatLabel>
            <StatNumber fontSize="lg" color="orange.600">
              {formatCurrency(financeStats.pendingPayouts)}
            </StatNumber>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">Commissions</StatLabel>
            <StatNumber fontSize="lg" color="purple.600">
              {formatCurrency(financeStats.totalCommissions)}
            </StatNumber>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">Vendor Payments</StatLabel>
            <StatNumber fontSize="lg" color="teal.600">
              {formatCurrency(financeStats.vendorPayments)}
            </StatNumber>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel fontSize="xs">Profit Margin</StatLabel>
            <StatNumber fontSize="lg" color="gray.600">
              {(
                (financeStats.totalCommissions /
                  Math.max(financeStats.totalRevenue, 1)) *
                100
              ).toFixed(1)}
              %
            </StatNumber>
          </Stat>
        </CardBody>
      </Card>
    </SimpleGrid>
  );
};

export default FinanceStatsGrid;
