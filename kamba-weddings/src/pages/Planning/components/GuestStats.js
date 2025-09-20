import {
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Card,
  CardHeader,
  CardBody,
  Heading,
  Text,
  Progress,
  VStack,
  HStack,
  Box,
  Flex,
} from "@chakra-ui/react";

export default function GuestStats({ guests }) {
  // Calculate statistics
  const totalGuests = guests.length;
  const totalWithPlusOnes = guests.reduce((total, guest) => {
    let count = 1; // Main guest
    if (guest.plusOne) {
      count += 1; // Plus one guest
    }
    return total + count;
  }, 0);

  const attending = guests.filter((g) => g.rsvpStatus === "attending").length;
  const attendingWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "attending")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);

  const declined = guests.filter((g) => g.rsvpStatus === "declined").length;
  const declinedWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "declined")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);

  const pending = guests.filter((g) => g.rsvpStatus === "pending").length;
  const pendingWithPlusOnes = guests
    .filter((g) => g.rsvpStatus === "pending")
    .reduce((total, guest) => {
      let count = 1; // Main guest
      if (guest.plusOne) {
        count += 1; // Plus one guest
      }
      return total + count;
    }, 0);

  const expectedAttendance = attendingWithPlusOnes;
  const rsvpRate =
    totalGuests > 0
      ? Math.round(((attending + declined) / totalGuests) * 100)
      : 0;

  return (
    <>
      {/* Overview Stats */}
      <SimpleGrid columns={{ base: 2, md: 5 }} spacing={6}>
        <Stat>
          <StatLabel>Total Attendees</StatLabel>
          <StatNumber color="brand.500">{totalWithPlusOnes}</StatNumber>
          <StatHelpText>Including plus ones</StatHelpText>
        </Stat>
        <Stat>
          <StatLabel>Total Guests</StatLabel>
          <StatNumber color="brand.500">{totalGuests}</StatNumber>
          <StatHelpText>Primary guests invited</StatHelpText>
        </Stat>
        <Stat>
          <StatLabel>Attending</StatLabel>
          <StatNumber color="green.500">{attending}</StatNumber>
          <StatHelpText>{attendingWithPlusOnes} total</StatHelpText>
        </Stat>
        <Stat>
          <StatLabel>Declined</StatLabel>
          <StatNumber color="red.500">{declined}</StatNumber>
          <StatHelpText>{declinedWithPlusOnes} total</StatHelpText>
        </Stat>
        <Stat>
          <StatLabel>RSVP Rate</StatLabel>
          <StatNumber color="gold.500">{rsvpRate}%</StatNumber>
          <StatHelpText>Guest responses</StatHelpText>
        </Stat>
      </SimpleGrid>

      {/* RSVP Progress Card */}
      <Card>
        <CardHeader>
          <Flex
            justify="space-between"
            align={{ base: "flex-start", sm: "center" }}
            direction={{ base: "column", sm: "row" }}
            gap={2}
          >
            <Box>
              <Heading size="md">RSVP Progress</Heading>
              <Text color="gray.600" fontSize="sm">
                Expected attendance: {expectedAttendance} people
              </Text>
            </Box>
          </Flex>
        </CardHeader>
        <CardBody pt={0}>
          <Progress
            value={rsvpRate}
            colorScheme="gold"
            size="lg"
            rounded="md"
            mb={4}
          />
          <SimpleGrid columns={{ base: 2, md: 3 }} spacing={4}>
            <VStack spacing={1}>
              <HStack>
                <Box w={3} h={3} bg="green.500" rounded="full" />
                <Text fontSize="sm">{attending} Attending</Text>
              </HStack>
              <Text fontSize="xs" color="gray.500">
                ({attendingWithPlusOnes} with plus ones)
              </Text>
            </VStack>
            <VStack spacing={1}>
              <HStack>
                <Box w={3} h={3} bg="red.500" rounded="full" />
                <Text fontSize="sm">{declined} Declined</Text>
              </HStack>
              <Text fontSize="xs" color="gray.500">
                ({declinedWithPlusOnes} with plus ones)
              </Text>
            </VStack>
            <VStack spacing={1}>
              <HStack>
                <Box w={3} h={3} bg="gray.400" rounded="full" />
                <Text fontSize="sm">{pending} Pending</Text>
              </HStack>
              <Text fontSize="xs" color="gray.500">
                ({pendingWithPlusOnes} with plus ones)
              </Text>
            </VStack>
          </SimpleGrid>
        </CardBody>
      </Card>
    </>
  );
}
