import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Text,
  Button,
  Alert,
  AlertIcon,
  useDisclosure,
  useToast,
  useColorModeValue,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";
import {
  getAllVendors,
  getVendorStats,
  approveVendor,
  rejectVendor,
  updateVendorStatus,
} from "../../firebase/adminFirestore";

// Import subcomponents
import VendorStatsCards from "./VendorManagement/VendorStatsCards";
import VendorFilters from "./VendorManagement/VendorFilters";
import VendorTable from "./VendorManagement/VendorTable";
import VendorFormModal from "./VendorManagement/VendorFormModal";
import VendorDetailsModal from "./VendorManagement/VendorDetailsModal";

const VendorManagement = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();

  const [vendors, setVendors] = useState([]);
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editingVendor, setEditingVendor] = useState(null);
  const [vendorStats, setVendorStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    suspended: 0,
    rejected: 0,
    revenue: 0,
    monthlyBookings: 0,
    avgRating: 0,
  });

  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load vendors and stats
  useEffect(() => {
    loadVendorsData();
  }, []);

  const loadVendorsData = async () => {
    try {
      setLoading(true);
      const [vendorsData, statsData] = await Promise.all([
        getAllVendors(),
        getVendorStats(),
      ]);
      setVendors(vendorsData);

      // Calculate additional stats from vendors data
      const suspended = vendorsData.filter(
        (v) => v.status === "suspended"
      ).length;
      const rejected = vendorsData.filter(
        (v) => v.status === "rejected"
      ).length;
      const monthlyBookings = vendorsData.reduce(
        (sum, v) => sum + (v.monthlyBookings || 0),
        0
      );
      const avgRating =
        vendorsData.length > 0
          ? vendorsData.reduce((sum, v) => sum + (v.rating || 0), 0) /
            vendorsData.length
          : 0;

      setVendorStats({
        ...statsData,
        suspended,
        rejected,
        monthlyBookings,
        avgRating,
      });
    } catch (error) {
      console.error("Error loading vendors:", error);
      toast({
        title: "Error",
        description: "Failed to load vendor data",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Filter vendors based on search and filters
  useEffect(() => {
    let filtered = vendors;

    if (searchTerm) {
      filtered = filtered.filter(
        (vendor) =>
          vendor.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vendor.businessName
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          vendor.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          vendor.category?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((vendor) => vendor.status === statusFilter);
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(
        (vendor) => vendor.category === categoryFilter
      );
    }

    setFilteredVendors(filtered);
  }, [vendors, searchTerm, statusFilter, categoryFilter]);

  const handleApproveVendor = async (vendorId) => {
    try {
      await approveVendor(vendorId);
      toast({
        title: "Vendor Approved",
        description: "Vendor has been approved and can now accept bookings",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to approve vendor",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleRejectVendor = async (vendorId) => {
    try {
      await rejectVendor(vendorId);
      toast({
        title: "Vendor Rejected",
        description: "Vendor application has been rejected",
        status: "info",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to reject vendor",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleToggleStatus = async (vendorId, currentStatus) => {
    try {
      const newStatus = currentStatus === "active" ? "suspended" : "active";
      await updateVendorStatus(vendorId, newStatus);
      toast({
        title: "Status Updated",
        description: `Vendor ${newStatus}`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      loadVendorsData();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update vendor status",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const openVendorDetails = (vendor) => {
    setSelectedVendor(vendor);
    onDetailsOpen();
  };

  const openEditModal = (vendor) => {
    setEditingVendor(vendor);
    onOpen();
  };

  const handleViewAnalytics = (vendor) => {
    toast({
      title: "Feature Coming Soon",
      description: "Vendor analytics dashboard",
      status: "info",
      duration: 2000,
      isClosable: true,
    });
  };

  const handleModalClose = () => {
    onClose();
    setEditingVendor(null);
  };

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <HStack mb={6} justify="space-between">
          <VStack align="start" spacing={1}>
            <Heading size="lg">Vendor Management</Heading>
            <Text color="gray.600">
              Manage service providers and vendor applications
            </Text>
          </VStack>
          <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={onOpen}>
            Add Vendor
          </Button>
        </HStack>

        {/* Stats Cards */}
        <VendorStatsCards vendorStats={vendorStats} />

        {/* Filters */}
        <VendorFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
        />

        {/* Pending Approvals Alert */}
        {vendorStats.pending > 0 && (
          <Alert status="warning" mb={6} borderRadius="lg">
            <AlertIcon />
            <Text>
              You have {vendorStats.pending} vendor applications awaiting
              approval
            </Text>
          </Alert>
        )}

        {/* Vendors Table */}
        <VendorTable
          filteredVendors={filteredVendors}
          loading={loading}
          onViewDetails={openVendorDetails}
          onEdit={openEditModal}
          onApprove={handleApproveVendor}
          onReject={handleRejectVendor}
          onToggleStatus={handleToggleStatus}
          onViewAnalytics={handleViewAnalytics}
        />

        {/* Vendor Form Modal */}
        <VendorFormModal
          isOpen={isOpen}
          onClose={handleModalClose}
          editingVendor={editingVendor}
          onSuccess={loadVendorsData}
        />

        {/* Vendor Details Modal */}
        <VendorDetailsModal
          isOpen={isDetailsOpen}
          onClose={onDetailsClose}
          selectedVendor={selectedVendor}
          onSuccess={loadVendorsData}
        />
      </Container>
    </Box>
  );
};

export default VendorManagement;
