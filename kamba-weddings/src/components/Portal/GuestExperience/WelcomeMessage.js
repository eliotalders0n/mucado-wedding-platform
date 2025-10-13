import { Box, Text, Alert, AlertIcon } from "@chakra-ui/react";

/**
 * Custom welcome message alert component
 * @param {string} message - Portal welcome message from wedding settings
 */
export default function WelcomeMessage({ message }) {
  if (!message) return null;

  return (
    <Alert
      status="info"
      borderRadius="xl"
      bg="blue.50"
      borderColor="blue.200"
    >
      <AlertIcon />
      <Box>
        <Text fontSize="md" color="blue.800">
          {message}
        </Text>
      </Box>
    </Alert>
  );
}
