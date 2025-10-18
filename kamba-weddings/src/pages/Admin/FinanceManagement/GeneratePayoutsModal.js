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
  VStack,
  HStack,
  Text,
  Box,
  Checkbox,
  Badge,
  Alert,
  AlertIcon,
  Divider,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Spinner,
  useToast,
} from "@chakra-ui/react";
import {
  getUnpaidBudgetsByVendor,
  generatePayoutFromBudget,
} from "../../../firebase/adminFirestore";

const GeneratePayoutsModal = ({ isOpen, onClose, onSuccess }) => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [vendorBudgets, setVendorBudgets] = useState([]);
  const [selectedItems, setSelectedItems] = useState({});

  useEffect(() => {
    if (isOpen) {
      loadUnpaidBudgets();
    }
  }, [isOpen]);

  const loadUnpaidBudgets = async () => {
    try {
      setLoading(true);
      const unpaidBudgets = await getUnpaidBudgetsByVendor();
      setVendorBudgets(unpaidBudgets);

      // Initialize all items as selected
      const initialSelection = {};
      unpaidBudgets.forEach((vendor) => {
        initialSelection[vendor.vendorId] = vendor.items.map((item) => item.id);
      });
      setSelectedItems(initialSelection);
    } catch (error) {
      console.error("Error loading unpaid budgets:", error);
      toast({
        title: "Error",
        description: "Failed to load unpaid budgets",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleVendorSelection = (vendorId, allItems) => {
    setSelectedItems((prev) => {
      const currentItems = prev[vendorId] || [];
      if (currentItems.length === allItems.length) {
        // Deselect all
        return { ...prev, [vendorId]: [] };
      } else {
        // Select all
        return { ...prev, [vendorId]: allItems.map((item) => item.id) };
      }
    });
  };

  const toggleItemSelection = (vendorId, itemId) => {
    setSelectedItems((prev) => {
      const vendorItems = prev[vendorId] || [];
      if (vendorItems.includes(itemId)) {
        return {
          ...prev,
          [vendorId]: vendorItems.filter((id) => id !== itemId),
        };
      } else {
        return {
          ...prev,
          [vendorId]: [...vendorItems, itemId],
        };
      }
    });
  };

  const getSelectedTotal = (vendorId) => {
    const vendor = vendorBudgets.find((v) => v.vendorId === vendorId);
    if (!vendor) return 0;

    const selected = selectedItems[vendorId] || [];
    return vendor.items
      .filter((item) => selected.includes(item.id))
      .reduce((sum, item) => sum + (item.actual || 0), 0);
  };

  const handleGeneratePayouts = async () => {
    try {
      setGenerating(true);
      let generatedCount = 0;

      for (const vendor of vendorBudgets) {
        const selected = selectedItems[vendor.vendorId] || [];
        if (selected.length > 0) {
          await generatePayoutFromBudget(vendor.vendorId, selected, {
            vendorName: vendor.vendorName,
            notes: `Payout generated from ${selected.length} budget items`,
          });
          generatedCount++;
        }
      }

      toast({
        title: "Payouts Generated",
        description: `Successfully created ${generatedCount} vendor payouts`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error generating payouts:", error);
      toast({
        title: "Error",
        description: "Failed to generate payouts",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setGenerating(false);
    }
  };

  const totalSelectedAmount = vendorBudgets.reduce(
    (sum, vendor) => sum + getSelectedTotal(vendor.vendorId),
    0
  );

  const totalSelectedVendors = vendorBudgets.filter(
    (vendor) => (selectedItems[vendor.vendorId] || []).length > 0
  ).length;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay />
      <ModalContent maxH="90vh">
        <ModalHeader>Generate Vendor Payouts from Budget</ModalHeader>
        <ModalCloseButton />
        <ModalBody overflowY="auto">
          {loading ? (
            <Box textAlign="center" py={10}>
              <Spinner size="xl" />
              <Text mt={4}>Loading unpaid budget items...</Text>
            </Box>
          ) : vendorBudgets.length === 0 ? (
            <Alert status="info">
              <AlertIcon />
              No unpaid budget items found with vendor assignments
            </Alert>
          ) : (
            <VStack spacing={6} align="stretch">
              <Alert status="info" borderRadius="md">
                <AlertIcon />
                <Box>
                  <Text fontWeight="semibold">
                    Select budget items to create vendor payouts
                  </Text>
                  <Text fontSize="sm">
                    This will create payout records and mark the selected
                    budget items as pending payment
                  </Text>
                </Box>
              </Alert>

              {vendorBudgets.map((vendor) => {
                const selectedCount = (selectedItems[vendor.vendorId] || [])
                  .length;
                const isAllSelected = selectedCount === vendor.items.length;
                const selectedTotal = getSelectedTotal(vendor.vendorId);

                return (
                  <Box
                    key={vendor.vendorId}
                    borderWidth="1px"
                    borderRadius="lg"
                    p={4}
                    bg="gray.50"
                  >
                    <HStack justify="space-between" mb={3}>
                      <HStack>
                        <Checkbox
                          isChecked={isAllSelected}
                          isIndeterminate={
                            selectedCount > 0 && !isAllSelected
                          }
                          onChange={() =>
                            toggleVendorSelection(
                              vendor.vendorId,
                              vendor.items
                            )
                          }
                        >
                          <Text fontWeight="bold" fontSize="lg">
                            {vendor.vendorName}
                          </Text>
                        </Checkbox>
                        <Badge colorScheme="blue">
                          {selectedCount}/{vendor.items.length} items
                        </Badge>
                      </HStack>
                      <VStack align="end" spacing={0}>
                        <Text fontSize="sm" color="gray.600">
                          Selected Total
                        </Text>
                        <Text fontWeight="bold" fontSize="lg" color="green.600">
                          ZMW {selectedTotal.toLocaleString()}
                        </Text>
                      </VStack>
                    </HStack>

                    <Divider mb={3} />

                    <Table size="sm" variant="simple">
                      <Thead>
                        <Tr>
                          <Th width="40px"></Th>
                          <Th>Wedding</Th>
                          <Th>Item/Service</Th>
                          <Th>Category</Th>
                          <Th isNumeric>Amount</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {vendor.items.map((item) => {
                          const isSelected = (
                            selectedItems[vendor.vendorId] || []
                          ).includes(item.id);

                          return (
                            <Tr
                              key={item.id}
                              bg={isSelected ? "blue.50" : "white"}
                              _hover={{ bg: isSelected ? "blue.100" : "gray.50" }}
                            >
                              <Td>
                                <Checkbox
                                  isChecked={isSelected}
                                  onChange={() =>
                                    toggleItemSelection(
                                      vendor.vendorId,
                                      item.id
                                    )
                                  }
                                />
                              </Td>
                              <Td>
                                <Text fontSize="sm" fontWeight="medium">
                                  {item.weddingTitle}
                                </Text>
                              </Td>
                              <Td>
                                <VStack align="start" spacing={0}>
                                  <Text fontSize="sm" fontWeight="medium">
                                    {item.item}
                                  </Text>
                                  {item.service && (
                                    <Text fontSize="xs" color="gray.600">
                                      {item.service}
                                    </Text>
                                  )}
                                </VStack>
                              </Td>
                              <Td>
                                <Badge size="sm" colorScheme="purple">
                                  {item.category}
                                </Badge>
                              </Td>
                              <Td isNumeric>
                                <Text fontWeight="semibold">
                                  ZMW {(item.actual || 0).toLocaleString()}
                                </Text>
                              </Td>
                            </Tr>
                          );
                        })}
                      </Tbody>
                    </Table>
                  </Box>
                );
              })}
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <VStack align="stretch" w="full" spacing={3}>
            <HStack justify="space-between" w="full" p={3} bg="blue.50" borderRadius="md">
              <Box>
                <Text fontSize="sm" color="gray.600">
                  Selected
                </Text>
                <Text fontWeight="bold">
                  {totalSelectedVendors} vendors
                </Text>
              </Box>
              <Box textAlign="right">
                <Text fontSize="sm" color="gray.600">
                  Total Amount
                </Text>
                <Text fontWeight="bold" fontSize="xl" color="green.600">
                  ZMW {totalSelectedAmount.toLocaleString()}
                </Text>
              </Box>
            </HStack>

            <HStack justify="flex-end" spacing={3}>
              <Button
                colorScheme="blue"
                onClick={handleGeneratePayouts}
                isLoading={generating}
                loadingText="Generating..."
                isDisabled={totalSelectedVendors === 0}
              >
                Generate {totalSelectedVendors} Payout
                {totalSelectedVendors !== 1 ? "s" : ""}
              </Button>
              <Button variant="ghost" onClick={onClose} isDisabled={generating}>
                Cancel
              </Button>
            </HStack>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default GeneratePayoutsModal;
