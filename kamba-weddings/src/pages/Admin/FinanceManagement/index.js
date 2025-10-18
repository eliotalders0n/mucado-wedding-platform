import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Text,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  useDisclosure,
  useToast,
  useColorModeValue,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { DownloadIcon, AddIcon } from "@chakra-ui/icons";
import {
  getFinanceStats,
  getVendorPayouts,
  getWeddingRevenue,
  getMonthlyTransactions,
  exportFinancialData,
  confirmVendorPayout,
  confirmVendorPayoutWithBudgetUpdate,
} from "../../../firebase/adminFirestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../../../firebase/config";
import GeneratePayoutsModal from "./GeneratePayoutsModal";
import PaymentConfirmationModal from "./PaymentConfirmationModal";
import PayoutDetailsModal from "./PayoutDetailsModal";
import FinanceStatsGrid from "./components/FinanceStatsGrid";
import PayoutsTab from "./components/PayoutsTab";
import RevenueTab from "./components/RevenueTab";
import TransactionsTab from "./components/TransactionsTab";
import { formatCurrency } from "./utils";

const FinanceManagement = () => {
  const toast = useToast();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();
  const {
    isOpen: isConfirmOpen,
    onOpen: onConfirmOpen,
    onClose: onConfirmClose,
  } = useDisclosure();
  const {
    isOpen: isGenerateOpen,
    onOpen: onGenerateOpen,
    onClose: onGenerateClose,
  } = useDisclosure();

  const [loading, setLoading] = useState(true);
  const [selectedPayout, setSelectedPayout] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("this_month");
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [uploadingReceipt, setUploadingReceipt] = useState(false);
  const [confirmFormData, setConfirmFormData] = useState({
    paymentMethod: "cash",
    notes: "",
    receiptFile: null,
    receiptUrl: "",
  });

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

  const bgColor = useColorModeValue("gray.50", "gray.900");

  useEffect(() => {
    loadFinanceData();
  }, [dateFilter, statusFilter]);

  const loadFinanceData = async () => {
    try {
      setLoading(true);
      const [statsData, payoutsData, transactionsData, revenueData] =
        await Promise.all([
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

  const handleReceiptUpload = async (file) => {
    if (!file) return null;

    try {
      setUploadingReceipt(true);
      const timestamp = Date.now();
      const storageRef = ref(
        storage,
        `receipts/${selectedPayout.vendorId}/${timestamp}_${file.name}`
      );

      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);

      return downloadURL;
    } catch (error) {
      console.error("Error uploading receipt:", error);
      toast({
        title: "Upload Failed",
        description: "Failed to upload receipt",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return null;
    } finally {
      setUploadingReceipt(false);
    }
  };

  const handleConfirmPayout = async () => {
    if (!selectedPayout) return;

    try {
      setConfirmLoading(true);

      let receiptUrl = confirmFormData.receiptUrl;

      // Upload receipt if provided
      if (confirmFormData.receiptFile) {
        receiptUrl = await handleReceiptUpload(confirmFormData.receiptFile);
        if (!receiptUrl) {
          setConfirmLoading(false);
          return;
        }
      }

      // Confirm the payout with all details
      // If payout has budget items, use the budget update function
      if (selectedPayout.source === "budget" && selectedPayout.budgetItemIds) {
        await confirmVendorPayoutWithBudgetUpdate(selectedPayout.id, {
          amount: selectedPayout.amount,
          paymentMethod: confirmFormData.paymentMethod,
          notes: confirmFormData.notes,
          receiptUrl,
          confirmedBy: "admin", // In a real app, use current admin user ID
        });
      } else {
        await confirmVendorPayout(selectedPayout.id, {
          amount: selectedPayout.amount,
          paymentMethod: confirmFormData.paymentMethod,
          notes: confirmFormData.notes,
          receiptUrl,
          confirmedBy: "admin", // In a real app, use current admin user ID
        });
      }

      toast({
        title: "Payment Confirmed",
        description: `Payment of ZMW ${selectedPayout.amount.toLocaleString()} has been confirmed`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      // Reset form and close modals
      setConfirmFormData({
        paymentMethod: "cash",
        notes: "",
        receiptFile: null,
        receiptUrl: "",
      });
      onConfirmClose();
      onDetailsClose();
      loadFinanceData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to confirm payment",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setConfirmLoading(false);
    }
  };

  const openConfirmModal = (payout) => {
    setSelectedPayout(payout);
    setConfirmFormData({
      paymentMethod: payout.vendorPaymentInfo?.preferredMethod || "cash",
      notes: "",
      receiptFile: null,
      receiptUrl: "",
    });
    onConfirmOpen();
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
    const rows = data.map((row) => Object.values(row).join(","));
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

  const filteredPayouts = payouts.filter((payout) =>
    payout.vendorName.toLowerCase().includes(searchTerm.toLowerCase())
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
          <HStack spacing={3}>
            <Button
              leftIcon={<AddIcon />}
              colorScheme="green"
              onClick={onGenerateOpen}
            >
              Generate Payouts
            </Button>
            <Button
              leftIcon={<DownloadIcon />}
              colorScheme="blue"
              onClick={handleExportData}
            >
              Export Financial Data
            </Button>
          </HStack>
        </HStack>

        {/* Finance Stats */}
        <FinanceStatsGrid financeStats={financeStats} />

        {/* Alert for pending payouts */}
        {financeStats.pendingPayouts > 0 && (
          <Alert status="warning" mb={6} borderRadius="lg">
            <AlertIcon />
            <Text>
              You have {formatCurrency(financeStats.pendingPayouts)} in pending
              vendor payouts requiring attention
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
            <PayoutsTab
              loading={loading}
              payouts={filteredPayouts}
              openConfirmModal={openConfirmModal}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              dateFilter={dateFilter}
              setDateFilter={setDateFilter}
            />
            <RevenueTab
              revenueBreakdown={revenueBreakdown}
              financeStats={financeStats}
              transactions={transactions}
            />
            <TransactionsTab transactions={transactions} />
          </TabPanels>
        </Tabs>

        {/* Generate Payouts Modal */}
        <GeneratePayoutsModal
          isOpen={isGenerateOpen}
          onClose={onGenerateClose}
          onSuccess={loadFinanceData}
        />

        {/* Payment Confirmation Modal */}
        <PaymentConfirmationModal
          isOpen={isConfirmOpen}
          onClose={onConfirmClose}
          selectedPayout={selectedPayout}
          confirmFormData={confirmFormData}
          setConfirmFormData={setConfirmFormData}
          handleConfirmPayout={handleConfirmPayout}
          confirmLoading={confirmLoading}
          uploadingReceipt={uploadingReceipt}
        />

        {/* Payout Details Modal */}
        <PayoutDetailsModal
          isOpen={isDetailsOpen}
          onClose={onDetailsClose}
          selectedPayout={selectedPayout}
          openConfirmModal={openConfirmModal}
        />
      </Container>
    </Box>
  );
};

export default FinanceManagement;
