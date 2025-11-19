import { Box, Heading, Text } from "@chakra-ui/react";

export default function GuestListHeader() {
  return (
    <Box>
      <Heading size="lg" color="brand.500" mb={2}>
        Guest List Management
      </Heading>
      <Text color="gray.600">
        Manage your wedding guest list, track RSVPs, and organize seating
      </Text>
    </Box>
  );
}
