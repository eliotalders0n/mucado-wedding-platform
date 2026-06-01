import {
  Card,
  CardHeader,
  CardBody,
  Heading,
  VStack,
  HStack,
  Box,
  Text,
  Button,
  Badge,
} from "@chakra-ui/react";

export default function BudgetSuggestions({
  availableSuggestions,
  onAddSuggestion,
  eventTypeLabel = "Event",
}) {
  if (availableSuggestions.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Suggested {eventTypeLabel} Budget Items</Heading>
      </CardHeader>
      <CardBody>
        <VStack spacing={2} align="stretch">
          {availableSuggestions.map((suggestion, index) => (
            <HStack
              key={index}
              justify="space-between"
              p={2}
              bg="gray.50"
              rounded="md"
            >
              <Box>
                <Text fontWeight="500" fontSize="sm">
                  {suggestion.item}
                </Text>
                <Badge size="xs" colorScheme="elegant">
                  {suggestion.category}
                </Badge>
              </Box>
              <Button
                size="xs"
                colorScheme="gold"
                variant="outline"
                onClick={() => onAddSuggestion(suggestion)}
              >
                Add
              </Button>
            </HStack>
          ))}
        </VStack>
      </CardBody>
    </Card>
  );
}
