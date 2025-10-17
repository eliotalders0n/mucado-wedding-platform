import {
  Card,
  CardHeader,
  CardBody,
  Heading,
  VStack,
  HStack,
  IconButton,
  Badge,
  Text,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  useBreakpointValue,
} from "@chakra-ui/react";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import BudgetItemCard from "./BudgetItemCard";

export default function BudgetItemsTable({
  budgetItems,
  onEdit,
  onDelete,
}) {
  const isDesktop = useBreakpointValue({ base: false, md: true });

  return (
    <Card>
      <CardHeader>
        <Heading size="md">Budget Items</Heading>
      </CardHeader>
      <CardBody>
        {isDesktop ? (
          <TableContainer>
            <Table variant="simple" size="sm">
              <Thead>
                <Tr>
                  <Th>Item</Th>
                  <Th>Category</Th>
                  <Th>Budgeted</Th>
                  <Th>Actual</Th>
                  <Th>Service/Vendor</Th>
                  <Th>Actions</Th>
                </Tr>
              </Thead>
              <Tbody>
                {budgetItems.map((item) => (
                  <Tr key={item.id}>
                    <Td>
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="600">{item.item}</Text>
                        {item.notes && (
                          <Text fontSize="xs" color="gray.500" noOfLines={1}>
                            {item.notes}
                          </Text>
                        )}
                      </VStack>
                    </Td>
                    <Td>
                      <Badge
                        colorScheme="elegant"
                        variant="subtle"
                        fontSize="xs"
                      >
                        {item.category}
                      </Badge>
                    </Td>
                    <Td>K{item.budgeted.toLocaleString()}</Td>
                    <Td>
                      <Text
                        color={
                          item.actual > item.budgeted ? "red.500" : "inherit"
                        }
                      >
                        K{item.actual.toLocaleString()}
                      </Text>
                    </Td>
                    <Td>
                      <VStack align="start" spacing={1}>
                        {item.service && (
                          <Text fontSize="sm" color="gray.700" fontWeight="500">
                            {item.service}
                          </Text>
                        )}
                        <Text fontSize="sm" color="gray.600">
                          {item.vendor || "Not set"}
                        </Text>
                      </VStack>
                    </Td>
                    <Td>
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
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </Table>
          </TableContainer>
        ) : (
          <VStack spacing={4} align="stretch">
            {budgetItems.map((item) => (
              <BudgetItemCard
                key={item.id}
                item={item}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </VStack>
        )}
      </CardBody>
    </Card>
  );
}
