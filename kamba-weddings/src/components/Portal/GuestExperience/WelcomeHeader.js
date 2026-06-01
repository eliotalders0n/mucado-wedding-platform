import {
  Box,
  Heading,
  Text,
  VStack,
  HStack,
  Badge,
  Card,
  CardBody,
  Icon,
} from "@chakra-ui/react";
import { CalendarIcon } from "@chakra-ui/icons";
import { formatWeddingDate } from "../../../utils/weddingUtils";
import { getEventDate, getEventDisplayName } from "../../../data/eventTypes";

/**
 * Welcome header component for guest portal
 * @param {object} wedding - Event data object
 * @param {object} guest - Guest data object (optional)
 * @param {number} daysUntil - Days until event
 */
export default function WelcomeHeader({ wedding, guest, daysUntil }) {
  return (
    <Box
      textAlign="center"
      bg="brand.50"
      p={{ base: 6, md: 8 }}
      rounded={{ base: "xl", md: "2xl" }}
      position="relative"
    >
      <VStack spacing={4}>
        <Heading
          size={{ base: "xl", md: "2xl" }}
          color="brand.600"
          fontFamily="serif"
        >
          {getEventDisplayName(wedding)}
        </Heading>

        <Text
          fontSize={{ base: "lg", md: "xl" }}
          color="gray.600"
          fontWeight="medium"
        >
          {formatWeddingDate(getEventDate(wedding))}
        </Text>

        {wedding.venue && (
          <HStack spacing={2}>
            <Icon as={CalendarIcon} color="gold.500" />
            <Text color="gray.600" fontSize={{ base: "md", md: "lg" }}>
              {wedding.venue}
            </Text>
          </HStack>
        )}

        {guest && (
          <Badge
            colorScheme="gold"
            variant="solid"
            fontSize={{ base: "sm", md: "md" }}
            px={{ base: 3, md: 4 }}
            py={1}
          >
            Welcome, {guest.name}!
          </Badge>
        )}
      </VStack>

      {daysUntil !== null && (
        <Box
          position="absolute"
          top={{ base: -5, md: -8 }}
          right={{ base: -3, md: -4 }}
        >
          <Card size="sm" variant="solid" bg="white" shadow="md">
            <CardBody textAlign="center" py={1}>
              <Text
                fontSize={{ base: "sm", md: "xl" }}
                fontWeight="bold"
                color="brand.600"
              >
                {daysUntil > 0
                  ? daysUntil
                  : daysUntil === 0
                  ? "TODAY!"
                  : "Past"}
              </Text>
              <Text fontSize="xs" color="gray.600">
                {daysUntil > 0
                  ? "days to go"
                  : daysUntil === 0
                  ? "Event Day"
                  : "days ago"}
              </Text>
            </CardBody>
          </Card>
        </Box>
      )}
    </Box>
  );
}
