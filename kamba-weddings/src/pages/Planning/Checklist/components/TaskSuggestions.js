import {
  Card,
  CardHeader,
  CardBody,
  Heading,
  VStack,
  Flex,
  Box,
  Text,
  HStack,
  Badge,
  Button,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Tooltip,
  Icon,
  useBreakpointValue,
} from "@chakra-ui/react";
import { InfoIcon } from "@chakra-ui/icons";
import { getPriorityColor } from "../utils";

export default function TaskSuggestions({
  availableSuggestions,
  onAddSuggestion,
  categories,
  eventTypeLabel = "Event",
}) {
  const isMobile = useBreakpointValue({ base: true, md: false });

  if (availableSuggestions.length === 0) return null;

  // Group suggestions by category
  const groupedSuggestions = categories.reduce((acc, category) => {
    const categorySuggestions = availableSuggestions.filter(
      (s) => s.category === category
    );
    if (categorySuggestions.length > 0) {
      acc[category] = categorySuggestions;
    }
    return acc;
  }, {});

  return (
    <Card>
      <CardHeader>
        <Flex justify="space-between" align="center">
          <Box>
            <Heading size="md" color="elegant.600">
              Suggested {eventTypeLabel} Tasks
            </Heading>
            <Text fontSize="sm" color="gray.600" mt={1}>
              {availableSuggestions.length} suggestions available
            </Text>
          </Box>
          <Tooltip
            label={`These are recommended tasks for a ${eventTypeLabel.toLowerCase()}. Click Add to include them in your checklist.`}
            placement="left"
            hasArrow
          >
            <Box>
              <Icon as={InfoIcon} color="gray.400" boxSize={4} />
            </Box>
          </Tooltip>
        </Flex>
      </CardHeader>
      <CardBody pt={0}>
        <Accordion allowMultiple defaultIndex={[0]}>
          {Object.entries(groupedSuggestions).map(
            ([category, suggestions]) => (
              <AccordionItem key={category} border="none" mb={2}>
                <AccordionButton
                  bg="gray.50"
                  _hover={{ bg: "gray.100" }}
                  rounded="md"
                  py={3}
                >
                  <Box flex="1" textAlign="left">
                    <HStack>
                      <Text fontWeight="600" fontSize="sm">
                        {category}
                      </Text>
                      <Badge colorScheme="gold" variant="subtle" fontSize="xs">
                        {suggestions.length} tasks
                      </Badge>
                    </HStack>
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
                <AccordionPanel pb={3} pt={3} px={2}>
                  <VStack spacing={2} align="stretch">
                    {suggestions.map((suggestion, index) => (
                      <Flex
                        key={index}
                        justify="space-between"
                        p={3}
                        bg="white"
                        border="1px solid"
                        borderColor="gray.200"
                        rounded="md"
                        direction={{ base: "column", sm: "row" }}
                        align={{ base: "flex-start", sm: "center" }}
                        gap={2}
                        _hover={{
                          borderColor: "gold.300",
                          shadow: "sm",
                        }}
                        transition="all 0.2s"
                      >
                        <Box flex="1">
                          <Text fontWeight="500" fontSize="sm" mb={1}>
                            {suggestion.title}
                          </Text>
                          {!isMobile && suggestion.description && (
                            <Text
                              fontSize="xs"
                              color="gray.600"
                              noOfLines={2}
                              mb={2}
                            >
                              {suggestion.description}
                            </Text>
                          )}
                          <HStack spacing={2}>
                            <Badge
                              size="xs"
                              colorScheme={getPriorityColor(
                                suggestion.priority
                              )}
                              variant="subtle"
                            >
                              {suggestion.priority}
                            </Badge>
                          </HStack>
                        </Box>
                        <Button
                          size="sm"
                          colorScheme="gold"
                          variant="outline"
                          onClick={() => onAddSuggestion(suggestion)}
                          flexShrink={0}
                          width={{ base: "100%", sm: "auto" }}
                        >
                          Add Task
                        </Button>
                      </Flex>
                    ))}
                  </VStack>
                </AccordionPanel>
              </AccordionItem>
            )
          )}
        </Accordion>
      </CardBody>
    </Card>
  );
}
