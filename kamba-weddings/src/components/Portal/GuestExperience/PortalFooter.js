import { Box, Text, VStack, Divider } from "@chakra-ui/react";
import { getEventHostName } from "../../../data/eventTypes";

/**
 * Portal footer component with branding
 * @param {object} wedding - Event data object
 */
export default function PortalFooter({ wedding }) {
  const hostName = getEventHostName(wedding) || "the host";

  return (
    <Box textAlign="center" py={8}>
      <Divider mb={6} />
      <VStack spacing={3}>
        <Text fontSize="sm" color="gray.600">
          Thank you for joining{" "}
          <Text as="span" fontWeight="600" color="brand.600">
            {hostName}
          </Text>
        </Text>
        <Text fontSize="xs" color="gray.500">
          Guest portal powered by{" "}
          <Text as="span" fontWeight="600" color="gold.500">
            MUCADO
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
