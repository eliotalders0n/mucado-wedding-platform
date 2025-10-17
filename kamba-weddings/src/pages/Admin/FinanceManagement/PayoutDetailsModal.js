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
  Grid,
  Box,
  Divider,
  Badge,
} from "@chakra-ui/react";
import { CheckIcon, AttachmentIcon } from "@chakra-ui/icons";
import { formatCurrency, getStatusColor } from "./utils";

const PayoutDetailsModal = ({
  isOpen,
  onClose,
  selectedPayout,
  openConfirmModal,
}) => (
  <Modal isOpen={isOpen} onClose={onClose} size="lg">
    <ModalOverlay />
    <ModalContent>
      <ModalHeader>Payout Details</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        {selectedPayout && (
          <VStack spacing={4} align="stretch">
            <Grid templateColumns="repeat(2, 1fr)" gap={4}>
              <Box>
                <Text fontWeight="semibold" mb={2}>
                  Vendor Information
                </Text>
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm">{selectedPayout.vendorName}</Text>
                  <Text fontSize="xs" color="gray.600">
                    {selectedPayout.vendorEmail}
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    {selectedPayout.category}
                  </Text>
                </VStack>
              </Box>
              <Box>
                <Text fontWeight="semibold" mb={2}>
                  Payout Details
                </Text>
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

            {/* Budget Items (if payout was generated from budget) */}
            {selectedPayout.source === "budget" &&
              selectedPayout.budgetItems && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Budget Items ({selectedPayout.budgetItems.length})
                  </Text>
                  <VStack spacing={2} align="stretch">
                    {selectedPayout.budgetItems.map((item, index) => (
                      <HStack
                        key={index}
                        justify="space-between"
                        p={3}
                        bg="gray.50"
                        borderRadius="md"
                      >
                        <VStack align="start" spacing={0}>
                          <Text fontSize="sm" fontWeight="medium">
                            {item.item}
                          </Text>
                          {item.service && (
                            <Text fontSize="xs" color="gray.600">
                              {item.service}
                            </Text>
                          )}
                          <Badge size="sm" colorScheme="purple" mt={1}>
                            {item.category}
                          </Badge>
                        </VStack>
                        <Text fontSize="sm" fontWeight="600">
                          ZMW {(item.amount || 0).toLocaleString()}
                        </Text>
                      </HStack>
                    ))}
                  </VStack>
                </Box>
              )}

            {/* Traditional booking summary (if not from budget) */}
            {selectedPayout.source !== "budget" && (
              <>
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Booking Summary
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {selectedPayout.bookingCount} bookings completed
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    Commission rate: {selectedPayout.commissionRate}%
                  </Text>
                </Box>

                {selectedPayout.transactions && (
                  <Box>
                    <Text fontWeight="semibold" mb={2}>
                      Recent Transactions
                    </Text>
                    <VStack spacing={2} align="stretch">
                      {selectedPayout.transactions
                        .slice(0, 3)
                        .map((transaction, index) => (
                          <HStack
                            key={index}
                            justify="space-between"
                            p={2}
                            bg="gray.50"
                            borderRadius="md"
                          >
                            <Text fontSize="sm">{transaction.description}</Text>
                            <Text fontSize="sm" fontWeight="600">
                              {formatCurrency(transaction.amount)}
                            </Text>
                          </HStack>
                        ))}
                    </VStack>
                  </Box>
                )}
              </>
            )}

            {selectedPayout.receiptUrl && (
              <Box>
                <Divider my={3} />
                <Text fontWeight="semibold" mb={2}>
                  Receipt
                </Text>
                <Button
                  size="sm"
                  leftIcon={<AttachmentIcon />}
                  onClick={() =>
                    window.open(selectedPayout.receiptUrl, "_blank")
                  }
                  colorScheme="blue"
                  variant="outline"
                >
                  View Receipt
                </Button>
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
              onClick={() => openConfirmModal(selectedPayout)}
            >
              Confirm Payment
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

export default PayoutDetailsModal;
