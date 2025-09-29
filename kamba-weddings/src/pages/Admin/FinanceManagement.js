import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Text,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Icon,
  useToast,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  StatArrow,
  useColorModeValue,
  Grid,
  Progress,
  Alert,
  AlertIcon,
  Divider,
} from "@chakra-ui/react";
import {
  SearchIcon,
  DownloadIcon,
  ViewIcon,
  CalendarIcon,
  AttachmentIcon,
  CheckIcon,
  WarningIcon,
} from "@chakra-ui/icons";
import {
  getFinanceStats,
  getVendorPayouts,
  getWeddingRevenue,
  getMonthlyTransactions,
  processVendorPayout,
  getCommissionBreakdown,
  exportFinancialData,
} from "../../firebase/adminFirestore";

const FinanceManagement = () => {
  const toast = useToast();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();

  const [loading, setLoading] = useState(true);
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("this_month");

  const [financeStats, setFinanceStats] = useState({
    totalRevenue: 0,
    monthlyRevenue: 0,
    pendingPayouts: 0,
    totalCommissions: 0,
    revenueGrowth: 0,
    vendorPayments: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [revenueBreakdown, setRevenueBreakdown] = useState([]);

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  useEffect(() => {
    loadFinanceData();
  }, [dateFilter]);

  const loadFinanceData = async () => {
    try {
      setLoading(true);
      const [statsData, payoutsData, transactionsData, revenueData] = await Promise.all([
        getFinanceStats(),
        getVendorPayouts(statusFilter),
        getMonthlyTransactions(dateFilter),
        getWeddingRevenue(dateFilter),
      ]);

      setFinanceStats(statsData);
      setPayouts(payoutsData);
      setTransactions(transactionsData);
      setRevenueBreakdown(revenueData);
    } catch (error) {
      console.error("Error loading finance data:", error);
      toast({
        title: "Error",
        description: "Failed to load financial data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProcessPayout = async (payoutId, amount) => {
    try {
      await processVendorPayout(payoutId, amount);
      toast({
        title: "Payout Processed",
        description: `Payout of ZMW ${amount.toLocaleString()} has been processed`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadFinanceData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process payout",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleExportData = async () => {
    try {
      const data = await exportFinancialData(dateFilter);
      // Create and download CSV
      const csv = convertToCSV(data);
      downloadCSV(csv, `kamba-weddings-finance-${dateFilter}.csv`);

      toast({
        title: "Export Complete",
        description: "Financial data has been exported successfully",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Export Failed",
        description: "Failed to export financial data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const convertToCSV = (data) => {
    if (!data.length) return "";

    const headers = Object.keys(data[0]).join(",");
    const rows = data.map(row => Object.values(row).join(","));
    return [headers, ...rows].join("\n");
  };

  const downloadCSV = (csv, filename) => {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const formatCurrency = (amount) => {
    return `ZMW ${amount.toLocaleString()}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "green";
      case "pending": return "yellow";
      case "processing": return "blue";
      case "failed": return "red";
      default: return "gray";
    }
  };

  const PayoutDetailsModal = () => (
    <Modal isOpen={isDetailsOpen} onClose={onDetailsClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Payout Details</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {selectedPayout && (
            <VStack spacing={4} align="stretch">
              <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                <Box>
                  <Text fontWeight="semibold" mb={2}>Vendor Information</Text>
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm">{selectedPayout.vendorName}</Text>
                    <Text fontSize="xs" color="gray.600">{selectedPayout.vendorEmail}</Text>
                    <Text fontSize="xs" color="gray.600">{selectedPayout.category}</Text>
                  </VStack>
                </Box>
                <Box>
                  <Text fontWeight="semibold" mb={2}>Payout Details</Text>
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="600" color="green.600">
                      {formatCurrency(selectedPayout.amount)}
                    </Text>
                    <Badge colorScheme={getStatusColor(selectedPayout.status)}>
                      {selectedPayout.status}
                    </Badge>
                    <Text fontSize="xs" color="gray.600">
                      Due: {selectedPayout.dueDate?.toLocaleDateString()}
                    </Text>
                  </VStack>
                </Box>
              </Grid>

              <Divider />

              <Box>
                <Text fontWeight="semibold" mb={2}>Booking Summary</Text>
                <Text fontSize="sm" color="gray.600">
                  {selectedPayout.bookingCount} bookings completed
                </Text>
                <Text fontSize="sm" color="gray.600">
                  Commission rate: {selectedPayout.commissionRate}%
                </Text>
              </Box>

              {selectedPayout.transactions && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>Recent Transactions</Text>
                  <VStack spacing={2} align="stretch">
                    {selectedPayout.transactions.slice(0, 3).map((transaction, index) => (
                      <HStack key={index} justify="space-between" p={2} bg="gray.50" borderRadius="md">
                        <Text fontSize="sm">{transaction.description}</Text>
                        <Text fontSize="sm" fontWeight="600">
                          {formatCurrency(transaction.amount)}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              )}
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            {selectedPayout?.status === "pending" && (
              <Button
                colorScheme="green"
                leftIcon={<CheckIcon />}
                onClick={() => handleProcessPayout(selectedPayout.id, selectedPayout.amount)}
              >
                Process Payout
              </Button>
            )}
            <Button variant="ghost" onClick={onDetailsClose}>
              Close
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <HStack mb={6} justify="space-between">
          <VStack align="start" spacing={1}>
            <Heading size="lg">Finance Management</Heading>
            <Text color="gray.600">
              Revenue tracking, vendor payouts, and financial analytics
            </Text>
          </VStack>
          <Button leftIcon={<DownloadIcon />} colorScheme="blue" onClick={handleExportData}>
            Export Financial Data
          </Button>
        </HStack>

        {/* Finance Stats */}
        <SimpleGrid columns={{ base: 2, md: 3, lg: 6 }} spacing={4} mb={6}>
          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Total Revenue</StatLabel>
                <StatNumber fontSize="lg" color="green.600">
                  {formatCurrency(financeStats.totalRevenue)}
                </StatNumber>
                <StatHelpText>
                  <StatArrow type="increase" />
                  {financeStats.revenueGrowth}%
                </StatHelpText>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">This Month</StatLabel>
                <StatNumber fontSize="lg" color="blue.600">
                  {formatCurrency(financeStats.monthlyRevenue)}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Pending Payouts</StatLabel>
                <StatNumber fontSize="lg" color="orange.600">
                  {formatCurrency(financeStats.pendingPayouts)}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Commissions</StatLabel>
                <StatNumber fontSize="lg" color="purple.600">
                  {formatCurrency(financeStats.totalCommissions)}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Vendor Payments</StatLabel>
                <StatNumber fontSize="lg" color="teal.600">
                  {formatCurrency(financeStats.vendorPayments)}
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>

          <Card bg={cardBg}>
            <CardBody textAlign="center">
              <Stat>
                <StatLabel fontSize="xs">Profit Margin</StatLabel>
                <StatNumber fontSize="lg" color="gray.600">
                  {((financeStats.totalCommissions / Math.max(financeStats.totalRevenue, 1)) * 100).toFixed(1)}%
                </StatNumber>
              </Stat>
            </CardBody>
          </Card>
        </SimpleGrid>

        {/* Alert for pending payouts */}
        {financeStats.pendingPayouts > 0 && (
          <Alert status="warning" mb={6} borderRadius="lg">
            <AlertIcon />
            <Text>
              You have {formatCurrency(financeStats.pendingPayouts)} in pending vendor payouts requiring attention
            </Text>
          </Alert>
        )}

        <Tabs variant="enclosed" colorScheme="blue">
          <TabList>
            <Tab>Vendor Payouts</Tab>
            <Tab>Revenue Tracking</Tab>
            <Tab>Transaction History</Tab>
          </TabList>

          <TabPanels>
            {/* Vendor Payouts Tab */}
            <TabPanel px={0}>
              {/* Filters */}
              <Card bg={cardBg} mb={6}>
                <CardBody>
                  <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr" }} gap={4}>
                    <InputGroup>
                      <InputLeftElement>
                        <SearchIcon color="gray.400" />
                      </InputLeftElement>
                      <Input
                        placeholder="Search vendors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </InputGroup>
                    <Select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="failed">Failed</option>
                    </Select>
                    <Select
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                    >
                      <option value="this_month">This Month</option>
                      <option value="last_month">Last Month</option>
                      <option value="this_quarter">This Quarter</option>
                      <option value="this_year">This Year</option>
                    </Select>
                  </Grid>
                </CardBody>
              </Card>

              {/* Payouts Table */}
              <Card bg={cardBg}>
                <CardHeader>
                  <Heading size="md">Vendor Payouts</Heading>
                </CardHeader>
                <CardBody>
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
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    leftIcon={<ViewIcon />}
                                    onClick={() => {
                                      setSelectedPayout(payout);
                                      onDetailsOpen();
                                    }}
                                  >
                                    View
                                  </Button>
                                  {payout.status === "pending" && (
                                    <Button
                                      size="sm"
                                      colorScheme="green"
                                      leftIcon={<CheckIcon />}
                                      onClick={() => handleProcessPayout(payout.id, payout.amount)}
                                    >
                                      Pay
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
                </CardBody>
              </Card>
            </TabPanel>

            {/* Revenue Tracking Tab */}
            <TabPanel px={0}>
              <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={6}>
                <Card bg={cardBg}>
                  <CardHeader>
                    <Heading size="md">Revenue by Source</Heading>
                  </CardHeader>
                  <CardBody>
                    <VStack spacing={4}>
                      {revenueBreakdown.map((item, index) => (
                        <Box key={index} w="full">
                          <HStack justify="space-between" mb={2}>
                            <Text fontSize="sm" fontWeight="500">{item.source}</Text>
                            <Text fontSize="sm" fontWeight="600">
                              {formatCurrency(item.amount)}
                            </Text>
                          </HStack>
                          <Progress
                            value={(item.amount / financeStats.totalRevenue) * 100}
                            colorScheme="blue"
                            size="sm"
                            borderRadius="md"
                          />
                          <Text fontSize="xs" color="gray.600" mt={1}>
                            {((item.amount / financeStats.totalRevenue) * 100).toFixed(1)}% of total
                          </Text>
                        </Box>
                      ))}
                    </VStack>
                  </CardBody>
                </Card>

                <Card bg={cardBg}>
                  <CardHeader>
                    <Heading size="md">Monthly Trends</Heading>
                  </CardHeader>
                  <CardBody>
                    <VStack spacing={4}>
                      <Text fontSize="sm" color="gray.600">
                        Revenue growth analysis coming soon with Chart.js integration
                      </Text>
                      {/* Placeholder for chart integration */}
                      <Box h="200px" bg="gray.100" borderRadius="md" display="flex" alignItems="center" justifyContent="center">
                        <Text color="gray.500">Chart visualization will be added here</Text>
                      </Box>
                    </VStack>
                  </CardBody>
                </Card>
              </SimpleGrid>
            </TabPanel>

            {/* Transaction History Tab */}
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
                                  colorScheme={transaction.type === "income" ? "green" : "blue"}
                                >
                                  {transaction.type}
                                </Badge>
                              </Td>
                              <Td>
                                <Text
                                  fontSize="sm"
                                  fontWeight="600"
                                  color={transaction.type === "income" ? "green.600" : "blue.600"}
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
          </TabPanels>
        </Tabs>

        {/* Payout Details Modal */}
        <PayoutDetailsModal />
      </Container>
    </Box>
  );
};

export default FinanceManagement;