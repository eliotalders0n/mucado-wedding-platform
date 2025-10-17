import {
  Card,
  CardBody,
  VStack,
  Flex,
  Heading,
  HStack,
  IconButton,
  Badge,
  Text,
} from "@chakra-ui/react";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";

export default function BudgetItemCard({ item, onEdit, onDelete }) {
  return (
    <Card variant="outline" size="sm">
      <CardBody>
        <VStack align="stretch" spacing={3}>
          <Flex justify="space-between" align="center">
            <Heading size="sm">{item.item}</Heading>
            <HStack>
              <IconButton
                icon={<EditIcon />}
                size="sm"
                variant="ghost"
                colorScheme="gold"
                onClick={() => onEdit(item)}
              />
              <IconButton
                icon={<DeleteIcon />}
                size="sm"
                variant="ghost"
                colorScheme="red"
                onClick={() => onDelete(item.id)}
              />
            </HStack>
          </Flex>
          <Badge
            colorScheme="elegant"
            variant="subtle"
            fontSize="xs"
            alignSelf="flex-start"
          >
            {item.category}
          </Badge>
          <HStack justify="space-between">
            <Text color="gray.600">Budgeted:</Text>
            <Text fontWeight="600">K{item.budgeted.toLocaleString()}</Text>
          </HStack>
          <HStack justify="space-between">
            <Text color="gray.600">Actual:</Text>
            <Text
              fontWeight="600"
              color={item.actual > item.budgeted ? "red.500" : "inherit"}
            >
              K{item.actual.toLocaleString()}
            </Text>
          </HStack>
          {item.service && (
            <Text fontSize="sm" color="gray.600" fontWeight="500">
              Service: {item.service}
            </Text>
          )}
          {item.vendor && (
            <Text fontSize="sm" color="gray.500">
              Vendor: {item.vendor}
            </Text>
          )}
          {item.notes && (
            <Text fontSize="xs" color="gray.500">
              Notes: {item.notes}
            </Text>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
}
