import { Box, Text, VStack, Divider } from "@chakra-ui/react";

/**
 * Portal footer component with branding
 * @param {object} wedding - Wedding data object
 */
export default function PortalFooter({ wedding }) {
  const coupleName =
    wedding.bride && wedding.groom
      ? `${wedding.bride} & ${wedding.groom}`
      : "us";

  return (
    <Box textAlign="center" py={8}>
      <Divider mb={6} />
      <VStack spacing={3}>
        <Text fontSize="sm" color="gray.600">
          Thank you for celebrating with{" "}
          <Text as="span" fontWeight="600" color="brand.600">
            {coupleName}
          </Text>
        </Text>
        <Text fontSize="xs" color="gray.500">
          Guest portal powered by{" "}
          <Text as="span" fontWeight="600" color="gold.500">
            Kamba Weddings
          </Text>{" "}
          &{" "}
          <Text as="span" fontWeight="600" color="brand.500">
            Appfusion Studio
          </Text>
        </Text>
      </VStack>
    </Box>
  );
}
