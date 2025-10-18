import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  VStack,
  Text,
  HStack,
  Button,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import { formatCurrency, getStatusColor } from "../utils";

const PayoutsTable = ({ loading, payouts, openConfirmModal }) => {
  return (
    <TableContainer>
      <Table variant="simple">
        <Thead>
          <Tr>
            <Th>Vendor</Th>
            <Th>Amount</Th>
            <Th>Bookings</Th>
            <Th>Due Date</Th>
            <Th>Status</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {loading ? (
            <Tr>
              <Td colSpan={6} textAlign="center" py={8}>
                Loading payouts...
              </Td>
            </Tr>
          ) : payouts.length === 0 ? (
            <Tr>
              <Td colSpan={6} textAlign="center" py={8}>
                <Text color="gray.500">No payouts found</Text>
              </Td>
            </Tr>
          ) : (
            payouts.map((payout) => (
              <Tr key={payout.id}>
                <Td>
                  <VStack align="start" spacing={0}>
                    <Text fontWeight="semibold" fontSize="sm">
                      {payout.vendorName}
                    </Text>
                    <Text fontSize="xs" color="gray.600">
                      {payout.category}
                    </Text>
                  </VStack>
                </Td>
                <Td>
                  <Text fontWeight="600" color="green.600">
                    {formatCurrency(payout.amount)}
                  </Text>
                </Td>
                <Td>
                  <Text fontSize="sm">{payout.bookingCount} bookings</Text>
                </Td>
                <Td>
                  <Text fontSize="sm">
                    {payout.dueDate?.toLocaleDateString()}
                  </Text>
                </Td>
                <Td>
                  <Badge colorScheme={getStatusColor(payout.status)}>
                    {payout.status}
                  </Badge>
                </Td>
                <Td>
                  <HStack spacing={2}>
                    {payout.status === "pending" && (
                      <Button
                        size="sm"
                        colorScheme="green"
                        leftIcon={<CheckIcon />}
                        onClick={() => openConfirmModal(payout)}
                      >
                        Confirm Payment
                      </Button>
                    )}
                  </HStack>
                </Td>
              </Tr>
            ))
          )}
        </Tbody>
      </Table>
    </TableContainer>
  );
};

export default PayoutsTable;
