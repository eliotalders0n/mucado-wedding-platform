import {
  Card,
  CardBody,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  useColorModeValue,
} from "@chakra-ui/react";

const VendorStatsCards = ({ vendorStats }) => {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <SimpleGrid columns={{ base: 2, md: 5 }} spacing={4} mb={6}>
      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel>Total Vendors</StatLabel>
            <StatNumber color="blue.600">{vendorStats.total}</StatNumber>
            <StatHelpText>{vendorStats.suspended} suspended</StatHelpText>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel>Active Vendors</StatLabel>
            <StatNumber color="green.600">{vendorStats.active}</StatNumber>
            <StatHelpText>Taking bookings</StatHelpText>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel>Pending Approval</StatLabel>
            <StatNumber color="orange.600">{vendorStats.pending}</StatNumber>
            <StatHelpText>Awaiting review</StatHelpText>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel>Monthly Bookings</StatLabel>
            <StatNumber color="purple.600">
              {vendorStats.monthlyBookings}
            </StatNumber>
            <StatHelpText>Active contracts</StatHelpText>
          </Stat>
        </CardBody>
      </Card>

      <Card bg={cardBg}>
        <CardBody textAlign="center">
          <Stat>
            <StatLabel>Avg Rating</StatLabel>
            <StatNumber color="gold">
              {vendorStats.avgRating?.toFixed(1) || "0.0"} ⭐
            </StatNumber>
            <StatHelpText>Vendor satisfaction</StatHelpText>
          </Stat>
        </CardBody>
      </Card>
    </SimpleGrid>
  );
};

export default VendorStatsCards;
