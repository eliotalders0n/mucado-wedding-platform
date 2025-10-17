import {
  TabPanel,
  Card,
  CardHeader,
  Heading,
  CardBody,
  TableContainer,
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td,
  Text,
  Badge,
  useColorModeValue,
} from "@chakra-ui/react";
import { formatCurrency, getStatusColor } from "../utils";

const TransactionsTab = ({ transactions }) => {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <TabPanel px={0}>
      <Card bg={cardBg}>
        <CardHeader>
          <Heading size="md">Recent Transactions</Heading>
        </CardHeader>
        <CardBody>
          <TableContainer>
            <Table variant="simple">
              <Thead>
                <Tr>
                  <Th>Date</Th>
                  <Th>Description</Th>
                  <Th>Type</Th>
                  <Th>Amount</Th>
                  <Th>Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                {transactions.length === 0 ? (
                  <Tr>
                    <Td colSpan={5} textAlign="center" py={8}>
                      <Text color="gray.500">No transactions found</Text>
                    </Td>
                  </Tr>
                ) : (
                  transactions.map((transaction, index) => (
                    <Tr key={index}>
                      <Td>
                        <Text fontSize="sm">
                          {transaction.date?.toLocaleDateString()}
                        </Text>
                      </Td>
                      <Td>
                        <Text fontSize="sm">{transaction.description}</Text>
                      </Td>
                      <Td>
                        <Badge
                          colorScheme={
                            transaction.type === "income" ? "green" : "blue"
                          }
                        >
                          {transaction.type}
                        </Badge>
                      </Td>
                      <Td>
                        <Text
                          fontSize="sm"
                          fontWeight="600"
                          color={
                            transaction.type === "income"
                              ? "green.600"
                              : "blue.600"
                          }
                        >
                          {transaction.type === "income" ? "+" : "-"}
                          {formatCurrency(transaction.amount)}
                        </Text>
                      </Td>
                      <Td>
                        <Badge colorScheme={getStatusColor(transaction.status)}>
                          {transaction.status}
                        </Badge>
                      </Td>
                    </Tr>
                  ))
                )}
              </Tbody>
            </Table>
          </TableContainer>
        </CardBody>
      </Card>
    </TabPanel>
  );
};

export default TransactionsTab;
