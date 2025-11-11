import { useMemo } from "react";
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
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { normalizeCategory } from "../constants";

export default function CategoryBreakdown({ budgetItems }) {
  // Extract unique categories from actual budget items
  const categories = useMemo(() => {
    const categoryMap = new Map();

    budgetItems.forEach((item) => {
      const umbrellaCategory = normalizeCategory(item.category);

      if (!categoryMap.has(umbrellaCategory)) {
        categoryMap.set(umbrellaCategory, { budgeted: 0, actual: 0 });
      }
      const current = categoryMap.get(umbrellaCategory);
      current.budgeted += item.budgeted || 0;
      current.actual += item.actual || 0;
    });

    return Array.from(categoryMap.entries())
      .map(([name, totals]) => ({ name, ...totals }))
      .filter(cat => cat.budgeted > 0 || cat.actual > 0)
      .sort((a, b) => b.budgeted - a.budgeted); // Sort by budgeted amount
  }, [budgetItems]);

  if (categories.length === 0) {
    return (
      <Card>
        <CardHeader>
          <Heading size="md">Category Breakdown</Heading>
        </CardHeader>
        <CardBody>
          <Alert status="info">
            <AlertIcon />
            No budget items yet. Add items with vendors to see category breakdown.
          </Alert>
        </CardBody>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Category Breakdown</Heading>
      </CardHeader>
      <CardBody>
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
          {categories.map((category) => {
            const percentage =
              category.budgeted > 0
                ? Math.round((category.actual / category.budgeted) * 100)
                : 0;
            return (
              <Card key={category.name} variant="outline" size="sm">
                <CardBody>
                  <VStack align="stretch" spacing={2}>
                    <Heading size="xs" noOfLines={1}>
                      {category.name}
                    </Heading>
                    <HStack justify="space-between" fontSize="sm">
                      <Text color="gray.600">Budgeted:</Text>
                      <Text fontWeight="600">
                        K{category.budgeted.toLocaleString()}
                      </Text>
                    </HStack>
                    <HStack justify="space-between" fontSize="sm">
                      <Text color="gray.600">Spent:</Text>
                      <Text
                        fontWeight="600"
                        color={
                          category.actual > category.budgeted
                            ? "red.500"
                            : "inherit"
                        }
                      >
                        K{category.actual.toLocaleString()}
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
