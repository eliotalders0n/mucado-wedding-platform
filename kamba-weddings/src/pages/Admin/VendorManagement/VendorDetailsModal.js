import { useState, useEffect } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  HStack,
  VStack,
  Text,
  Box,
  Grid,
  SimpleGrid,
  Badge,
  Icon,
  Image,
  Divider,
  Alert,
  AlertIcon,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  useToast,
} from "@chakra-ui/react";
import {
  CheckIcon,
  CloseIcon,
  EmailIcon,
  PhoneIcon,
  AttachmentIcon,
} from "@chakra-ui/icons";
import {
  approveVendor,
  rejectVendor,
  updateVendorStatus,
  getVendorPaymentHistory,
} from "../../../firebase/adminFirestore";

const VendorDetailsModal = ({
  isOpen,
  onClose,
  selectedVendor,
  onSuccess,
}) => {
  const toast = useToast();
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    if (selectedVendor && isOpen) {
      loadPaymentHistory();
    }
  }, [selectedVendor, isOpen]);

  const loadPaymentHistory = async () => {
    if (!selectedVendor?.id) return;

    try {
      setLoadingHistory(true);
      const history = await getVendorPaymentHistory(selectedVendor.id);
      setPaymentHistory(history);
    } catch (error) {
      console.error("Error loading payment history:", error);
    } finally {
      setLoadingHistory(false);
    }
  };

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
      onSuccess();
      onClose();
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
      onSuccess();
      onClose();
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
      onSuccess();
      onClose();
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

  const getCategoryIcon = (category) => {
    switch (category) {
      case "photography":
        return "📸";
      case "catering":
        return "🍽️";
      case "decoration":
        return "🎨";
      case "music":
        return "🎵";
      case "venue":
        return "🏛️";
      case "bridal":
        return "✨";
      case "makeup":
        return "💄";
      case "flowers":
        return "💐";
      default:
        return "🎉";
    }
  };

  const getCategoryLabel = (category) => {
    if (category === "bridal") return "Attire & Styling";
    return category;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "pending":
        return "yellow";
      case "suspended":
        return "red";
      case "rejected":
        return "gray";
      default:
        return "gray";
    }
  };

  if (!selectedVendor) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent maxW="900px">
        <ModalHeader>
          <HStack>
            <Text>{getCategoryIcon(selectedVendor.category)}</Text>
            <VStack align="start" spacing={0}>
              <Text>{selectedVendor.businessName || selectedVendor.name}</Text>
              <Text fontSize="sm" color="gray.600">
                {getCategoryLabel(selectedVendor.category)} vendor
              </Text>
            </VStack>
          </HStack>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Tabs variant="enclosed" colorScheme="blue">
            <TabList>
              <Tab>General Info</Tab>
              <Tab>Payment Info</Tab>
              <Tab>Payment History</Tab>
            </TabList>

            <TabPanels>
              {/* General Information Tab */}
              <TabPanel px={0}>
                <VStack spacing={4} align="stretch">
                  <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                    <Box>
                      <Text fontWeight="semibold" mb={2}>
                        Contact Information
                      </Text>
                      <VStack align="start" spacing={2}>
                        <HStack>
                          <Icon as={EmailIcon} color="blue.500" />
                          <Text fontSize="sm">{selectedVendor.email}</Text>
                        </HStack>
                        <HStack>
                          <Icon as={PhoneIcon} color="green.500" />
                          <Text fontSize="sm">{selectedVendor.phone}</Text>
                        </HStack>
                      </VStack>
                    </Box>
                    <Box>
                      <Text fontWeight="semibold" mb={2}>
                        Business Details
                      </Text>
                      <VStack align="start" spacing={2}>
                        <HStack>
                          <Badge
                            colorScheme={getStatusColor(selectedVendor.status)}
                          >
                            {selectedVendor.status}
                          </Badge>
                        </HStack>
                        <Text fontSize="sm">
                          Member since:{" "}
                          {selectedVendor.createdAt?.toLocaleDateString()}
                        </Text>
                      </VStack>
                    </Box>
                  </Grid>

                  {selectedVendor.description && (
                    <Box>
                      <Text fontWeight="semibold" mb={2}>
                        Description
                      </Text>
                      <Text fontSize="sm" color="gray.600">
                        {selectedVendor.description}
                      </Text>
                    </Box>
                  )}

                  {selectedVendor.services &&
                    selectedVendor.services.length > 0 && (
                      <Box>
                        <Text fontWeight="semibold" mb={2}>
                          Services Offered
                        </Text>
                        <SimpleGrid columns={2} spacing={2}>
                          {selectedVendor.services.map((service, index) => (
                            <Badge key={index} variant="outline">
                              {service}
                            </Badge>
                          ))}
                        </SimpleGrid>
                      </Box>
                    )}

                  {selectedVendor.portfolio &&
                    selectedVendor.portfolio.length > 0 && (
                      <Box>
                        <Text fontWeight="semibold" mb={2}>
                          Portfolio
                        </Text>
                        <SimpleGrid columns={3} spacing={2}>
                          {selectedVendor.portfolio
                            .slice(0, 6)
                            .map((image, index) => (
                              <Image
                                key={index}
                                src={image}
                                alt={`Portfolio ${index + 1}`}
                                borderRadius="md"
                                h="80px"
                                objectFit="cover"
                              />
                            ))}
                        </SimpleGrid>
                      </Box>
                    )}

                  {/* Vendor Performance Metrics */}
                  <Box>
                    <Text fontWeight="semibold" mb={2}>
                      Performance Metrics
                    </Text>
                    <SimpleGrid columns={2} spacing={4}>
                      <Box p={3} bg="blue.50" borderRadius="md">
                        <Text fontSize="lg" fontWeight="bold" color="blue.600">
                          {selectedVendor.totalBookings || 0}
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          Total Bookings
                        </Text>
                      </Box>
                      <Box p={3} bg="green.50" borderRadius="md">
                        <Text
                          fontSize="lg"
                          fontWeight="bold"
                          color="green.600"
                        >
                          {selectedVendor.rating || 0}⭐
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          Average Rating
                        </Text>
                      </Box>
                      <Box p={3} bg="purple.50" borderRadius="md">
                        <Text
                          fontSize="lg"
                          fontWeight="bold"
                          color="purple.600"
                        >
                          ZMW {selectedVendor.totalRevenue?.toLocaleString() || 0}
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          Total Revenue
                        </Text>
                      </Box>
                      <Box p={3} bg="orange.50" borderRadius="md">
                        <Text
                          fontSize="lg"
                          fontWeight="bold"
                          color="orange.600"
                        >
                          {selectedVendor.responseTime || "N/A"}
                        </Text>
                        <Text fontSize="sm" color="gray.600">
                          Avg Response Time
                        </Text>
                      </Box>
                    </SimpleGrid>
                  </Box>
                </VStack>
              </TabPanel>

              {/* Payment Information Tab */}
              <TabPanel px={0}>
                <VStack spacing={4} align="stretch">
                  <Box>
                    <Text fontWeight="semibold" mb={3} fontSize="lg">
                      Payment Preferences
                    </Text>
                    <VStack align="start" spacing={3}>
                      <HStack>
                        <Text fontWeight="medium" minW="150px">
                          Preferred Method:
                        </Text>
                        <Badge
                          colorScheme={
                            selectedVendor.paymentInfo?.preferredMethod ===
                            "cash"
                              ? "green"
                              : selectedVendor.paymentInfo?.preferredMethod ===
                                "bank_transfer"
                              ? "blue"
                              : "purple"
                          }
                        >
                          {selectedVendor.paymentInfo?.preferredMethod ===
                          "cash"
                            ? "Cash"
                            : selectedVendor.paymentInfo?.preferredMethod ===
                              "bank_transfer"
                            ? "Bank Transfer"
                            : selectedVendor.paymentInfo?.preferredMethod ===
                              "mobile_money"
                            ? "Mobile Money"
                            : "Not Set"}
                        </Badge>
                      </HStack>

                      {selectedVendor.paymentInfo?.preferredMethod ===
                        "bank_transfer" && (
                        <>
                          <Divider />
                          <Text fontWeight="semibold" fontSize="md" mt={2}>
                            Bank Account Details
                          </Text>
                          <SimpleGrid columns={2} spacing={4} w="full">
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Bank Name
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo?.bankName || "N/A"}
                              </Text>
                            </Box>
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Branch Code
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo?.branchCode ||
                                  "N/A"}
                              </Text>
                            </Box>
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Account Name
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo?.accountName ||
                                  "N/A"}
                              </Text>
                            </Box>
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Account Number
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo?.accountNumber ||
                                  "N/A"}
                              </Text>
                            </Box>
                          </SimpleGrid>
                        </>
                      )}

                      {selectedVendor.paymentInfo?.preferredMethod ===
                        "mobile_money" && (
                        <>
                          <Divider />
                          <Text fontWeight="semibold" fontSize="md" mt={2}>
                            Mobile Money Details
                          </Text>
                          <SimpleGrid columns={2} spacing={4} w="full">
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Provider
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo?.mobileMoneyProvider?.toUpperCase() ||
                                  "N/A"}
                              </Text>
                            </Box>
                            <Box>
                              <Text fontSize="sm" color="gray.600">
                                Mobile Number
                              </Text>
                              <Text fontWeight="medium">
                                {selectedVendor.paymentInfo
                                  ?.mobileMoneyNumber || "N/A"}
                              </Text>
                            </Box>
                          </SimpleGrid>
                        </>
                      )}

                      {selectedVendor.paymentInfo?.paymentNotes && (
                        <>
                          <Divider />
                          <Box>
                            <Text fontSize="sm" color="gray.600" mb={1}>
                              Payment Notes
                            </Text>
                            <Text fontSize="sm">
                              {selectedVendor.paymentInfo.paymentNotes}
                            </Text>
                          </Box>
                        </>
                      )}
                    </VStack>
                  </Box>

                  {!selectedVendor.paymentInfo && (
                    <Alert status="info">
                      <AlertIcon />
                      No payment information has been set for this vendor yet.
                    </Alert>
                  )}
                </VStack>
              </TabPanel>

              {/* Payment History Tab */}
              <TabPanel px={0}>
                <VStack spacing={4} align="stretch">
                  <Box>
                    <Text fontWeight="semibold" mb={3} fontSize="lg">
                      Payment History
                    </Text>
                    {loadingHistory ? (
                      <Text color="gray.500" textAlign="center" py={4}>
                        Loading payment history...
                      </Text>
                    ) : paymentHistory.length === 0 ? (
                      <Alert status="info">
                        <AlertIcon />
                        No payment history found for this vendor.
                      </Alert>
                    ) : (
                      <VStack spacing={3} align="stretch">
                        {paymentHistory.map((payment, index) => (
                          <Box
                            key={payment.id || index}
                            p={4}
                            borderWidth="1px"
                            borderRadius="md"
                            bg="gray.50"
                          >
                            <HStack justify="space-between" mb={2}>
                              <VStack align="start" spacing={0}>
                                <Text fontWeight="semibold">
                                  ZMW {payment.amount?.toLocaleString() || 0}
                                </Text>
                                <Text fontSize="xs" color="gray.600">
                                  {payment.createdAt?.toLocaleDateString() ||
                                    "N/A"}
                                </Text>
                              </VStack>
                              <Badge
                                colorScheme={
                                  payment.status === "completed"
                                    ? "green"
                                    : payment.status === "pending"
                                    ? "yellow"
                                    : "blue"
                                }
                              >
                                {payment.status}
                              </Badge>
                            </HStack>
                            {payment.paymentMethod && (
                              <Text fontSize="sm" color="gray.600">
                                Method:{" "}
                                <Text as="span" fontWeight="medium">
                                  {payment.paymentMethod === "cash"
                                    ? "Cash"
                                    : payment.paymentMethod === "bank_transfer"
                                    ? "Bank Transfer"
                                    : "Mobile Money"}
                                </Text>
                              </Text>
                            )}
                            {payment.paymentNotes && (
                              <Text fontSize="sm" color="gray.600" mt={1}>
                                Notes: {payment.paymentNotes}
                              </Text>
                            )}
                            {payment.receiptUrl && (
                              <Button
                                size="xs"
                                mt={2}
                                leftIcon={<AttachmentIcon />}
                                onClick={() =>
                                  window.open(payment.receiptUrl, "_blank")
                                }
                              >
                                View Receipt
                              </Button>
                            )}
                          </Box>
                        ))}
                      </VStack>
                    )}
                  </Box>
                </VStack>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            {selectedVendor.status === "pending" && (
              <>
                <Button
                  colorScheme="green"
                  leftIcon={<CheckIcon />}
                  onClick={() => handleApproveVendor(selectedVendor.id)}
                >
                  Approve
                </Button>
                <Button
                  colorScheme="red"
                  leftIcon={<CloseIcon />}
                  onClick={() => handleRejectVendor(selectedVendor.id)}
                >
                  Reject
                </Button>
              </>
            )}
            {selectedVendor.status === "active" && (
              <Button
                colorScheme="orange"
                onClick={() => handleToggleStatus(selectedVendor.id, "active")}
              >
                Suspend
              </Button>
            )}
            {selectedVendor.status === "suspended" && (
              <Button
                colorScheme="green"
                onClick={() =>
                  handleToggleStatus(selectedVendor.id, "suspended")
                }
              >
                Activate
              </Button>
            )}
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default VendorDetailsModal;
