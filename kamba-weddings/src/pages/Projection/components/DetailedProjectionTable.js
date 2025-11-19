import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  HStack,
  Box,
  Heading,
  Badge,
  TableContainer,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  SimpleGrid,
  Text,
  Progress,
} from "@chakra-ui/react";
import { formatNum, formatCurrency } from "../utils/formatters";

const DetailedProjectionTable = ({ projectionData }) => {
  return (
    <Card w="full">
      <CardHeader>
        <HStack justify="space-between">
          <Heading size="md">Detailed Projection</Heading>
          <Badge colorScheme="blue">
            {projectionData.rows?.length || 0} months
          </Badge>
        </HStack>
      </CardHeader>
      <CardBody>
        <TableContainer
          maxH="350px"
          overflowY="auto"
          border="1px"
          borderColor="gray.200"
          borderRadius="md"
        >
          <Table size="xs" variant="striped">
            <Thead position="sticky" top={0} bg="gray.100" zIndex={1}>
              <Tr>
                <Th fontSize="xs" p={2}>
                  Period
                </Th>
                <Th fontSize="xs" p={2} isNumeric>
                  Bookings
                </Th>
                <Th fontSize="xs" p={2} isNumeric>
                  Revenue
                </Th>
                <Th fontSize="xs" p={2} isNumeric>
                  Costs
                </Th>
                <Th fontSize="xs" p={2} isNumeric>
                  Net
                </Th>
                <Th fontSize="xs" p={2} isNumeric>
                  Cumulative
                </Th>
              </Tr>
            </Thead>
            <Tbody>
              {projectionData.rows.map((row) => {
                const year = Math.ceil(row.month / 12);
                const monthInYear = ((row.month - 1) % 12) + 1;
                const monthNames = [
                  "Jan",
                  "Feb",
                  "Mar",
                  "Apr",
                  "May",
                  "Jun",
                  "Jul",
                  "Aug",
                  "Sep",
                  "Oct",
                  "Nov",
                  "Dec",
                ];
                return (
                  <Tr key={row.month}>
                    <Td fontSize="xs" p={2} fontWeight="500">
                      {monthNames[monthInYear - 1]} Y{year}
                    </Td>
                    <Td fontSize="xs" p={2} isNumeric>
                      {formatNum(row.bookings)}
                    </Td>
                    <Td fontSize="xs" p={2} isNumeric color="blue.600">
                      {formatNum(row.gross)}
                    </Td>
                    <Td fontSize="xs" p={2} isNumeric color="red.500">
                      {formatNum(row.marketingCost + row.operatingCost)}
                    </Td>
                    <Td
                      fontSize="xs"
                      p={2}
                      isNumeric
                      color={row.net >= 0 ? "green.600" : "red.500"}
                      fontWeight="600"
                    >
                      {formatNum(row.net)}
                    </Td>
                    <Td
                      fontSize="xs"
                      p={2}
                      isNumeric
                      color={
                        row.cumulativeNet >= 0 ? "green.600" : "red.500"
                      }
                    >
                      {formatNum(row.cumulativeNet)}
                    </Td>
                  </Tr>
                );
              })}
            </Tbody>
          </Table>
        </TableContainer>

        {/* Summary Statistics */}
        <SimpleGrid columns={3} spacing={4} mt={4} p={3} bg="gray.50" borderRadius="md">
          <Box textAlign="center">
            <Text fontSize="lg" fontWeight="bold" color="blue.600">
              {formatCurrency(projectionData.totalRevenue || 0)}
            </Text>
            <Text fontSize="xs" color="gray.600">
              Total Revenue
            </Text>
          </Box>
          <Box textAlign="center">
            <Text fontSize="lg" fontWeight="bold" color="red.500">
              {formatCurrency(
                (projectionData.totalOperatingCosts || 0) +
                  (projectionData.totalMarketingCosts || 0)
              )}
            </Text>
            <Text fontSize="xs" color="gray.600">
              Total Costs
            </Text>
          </Box>
          <Box textAlign="center">
            <Text
              fontSize="lg"
              fontWeight="bold"
              color={projectionData.totalNet >= 0 ? "green.600" : "red.500"}
            >
              {formatCurrency(projectionData.totalNet || 0)}
            </Text>
            <Text fontSize="xs" color="gray.600">
              Net Profit
            </Text>
            <Progress
              value={Math.max(
                0,
                Math.min(
                  100,
                  ((projectionData.totalNet || 0) /
                    (projectionData.totalRevenue || 1)) *
                    100
                )
              )}
              colorScheme={projectionData.totalNet >= 0 ? "green" : "red"}
              size="sm"
              mt={1}
            />
          </Box>
        </SimpleGrid>
      </CardBody>
    </Card>
  );
};

export default DetailedProjectionTable;
