import {
  Card,
  CardHeader,
  CardBody,
  Heading,
  SimpleGrid,
  VStack,
  HStack,
  Text,
  Progress,
} from "@chakra-ui/react";

export default function CategoryBreakdown({
  budgetCategories,
  getCategoryTotal,
  getCategoryActual,
}) {
  return (
    <Card>
      <CardHeader>
        <Heading size="md">Category Breakdown</Heading>
      </CardHeader>
      <CardBody>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
          {budgetCategories.map((category) => {
            const budgeted = getCategoryTotal(category);
            const actual = getCategoryActual(category);
            if (budgeted === 0 && actual === 0) return null;
            const percentage =
              budgeted > 0 ? Math.round((actual / budgeted) * 100) : 0;
            return (
              <Card key={category} variant="outline" size="sm">
                <CardBody>
                  <VStack align="stretch" spacing={2}>
                    <Heading size="xs" noOfLines={1}>
                      {category}
                    </Heading>
                    <HStack justify="space-between" fontSize="sm">
                      <Text color="gray.600">Budgeted:</Text>
                      <Text fontWeight="600">K{budgeted.toLocaleString()}</Text>
                    </HStack>
                    <HStack justify="space-between" fontSize="sm">
                      <Text color="gray.600">Spent:</Text>
                      <Text
                        fontWeight="600"
                        color={actual > budgeted ? "red.500" : "inherit"}
                      >
                        K{actual.toLocaleString()}
                      </Text>
                    </HStack>
                    <Progress
                      value={percentage}
                      size="sm"
                      colorScheme={percentage > 100 ? "red" : "green"}
                    />
                    <Text fontSize="xs" color="gray.500">
                      {percentage}% of budget
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            );
          })}
        </SimpleGrid>
      </CardBody>
    </Card>
  );
}
