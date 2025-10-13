import {
  Box,
  Text,
  Heading,
  HStack,
  Badge,
  Card,
  CardBody,
  Button,
  Flex,
  Icon,
} from "@chakra-ui/react";
import { TimeIcon } from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";

/**
 * Next event card component showing upcoming timeline event
 * @param {object} event - Next timeline event object
 * @param {string} weddingId - Wedding ID for routing
 */
export default function NextEventCard({ event, weddingId }) {
  if (!event) return null;

  return (
    <Card
      bg="gradient-to-r from-gold.50 to-brand.50"
      borderColor="gold.200"
      borderWidth="1px"
    >
      <CardBody>
        <Flex align="center" direction={{ base: "column", md: "row" }} gap={4}>
          <Box flex={1}>
            <HStack mb={2}>
              <Icon as={TimeIcon} color="gold.600" boxSize={5} />
              <Badge colorScheme="gold" variant="solid">
                Coming Up Next
              </Badge>
            </HStack>
            <Heading size="lg" color="gray.800" mb={2}>
              {event.title}
            </Heading>
            <Text color="gray.600" mb={2}>
              {event.description}
            </Text>
            <HStack spacing={4} flexWrap="wrap">
              <Text fontWeight="semibold" color="gold.700">
                {event.time}
              </Text>
              {event.location && (
                <Text color="gray.600">📍 {event.location}</Text>
              )}
            </HStack>
          </Box>
          <Button
            as={RouterLink}
            to={`/portal/${weddingId}/timeline`}
            colorScheme="gold"
            variant="outline"
            leftIcon={<TimeIcon />}
            size={{ base: "sm", md: "md" }}
            width={{ base: "full", md: "auto" }}
          >
            View Full Timeline
          </Button>
        </Flex>
      </CardBody>
    </Card>
  );
}
