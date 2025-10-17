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
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  Input,
  Spinner,
  Alert,
  AlertIcon,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import { formatCurrency } from "./utils";

const PaymentConfirmationModal = ({
  isOpen,
  onClose,
  selectedPayout,
  confirmFormData,
  setConfirmFormData,
  handleConfirmPayout,
  confirmLoading,
  uploadingReceipt,
}) => (
  <Modal isOpen={isOpen} onClose={onClose} size="lg">
    <ModalOverlay />
    <ModalContent>
      <ModalHeader>Confirm Payment</ModalHeader>
      <ModalCloseButton />
      <ModalBody>
        {selectedPayout && (
          <VStack spacing={4} align="stretch">
            {/* Payout Summary */}
            <Box p={4} bg="gray.50" borderRadius="md">
              <Text fontWeight="semibold" mb={2}>
                Payment Summary
              </Text>
              <Grid templateColumns="repeat(2, 1fr)" gap={3}>
                <Box>
                  <Text fontSize="sm" color="gray.600">
                    Vendor
                  </Text>
                  <Text fontWeight="medium">{selectedPayout.vendorName}</Text>
                </Box>
                <Box>
                  <Text fontSize="sm" color="gray.600">
                    Amount
                  </Text>
                  <Text fontWeight="bold" color="green.600">
                    {formatCurrency(selectedPayout.amount)}
                  </Text>
                </Box>
              </Grid>
            </Box>

            {/* Payment Method */}
            <FormControl isRequired>
              <FormLabel>Payment Method</FormLabel>
              <RadioGroup
                value={confirmFormData.paymentMethod}
                onChange={(value) =>
                  setConfirmFormData({
                    ...confirmFormData,
                    paymentMethod: value,
                  })
                }
              >
                <HStack spacing={4}>
                  <Radio value="cash">Cash</Radio>
                  <Radio value="bank_transfer">Bank Transfer</Radio>
                  <Radio value="mobile_money">Mobile Money</Radio>
                </HStack>
              </RadioGroup>
            </FormControl>

            {/* Receipt Upload */}
            <FormControl>
              <FormLabel>Upload Receipt (Optional)</FormLabel>
              <Input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setConfirmFormData({
                      ...confirmFormData,
                      receiptFile: file,
                    });
                  }
                }}
                pt={1}
              />
              {confirmFormData.receiptFile && (
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Selected: {confirmFormData.receiptFile.name}
                </Text>
              )}
              {uploadingReceipt && (
                <HStack mt={2} spacing={2}>
                  <Spinner size="sm" />
                  <Text fontSize="sm">Uploading receipt...</Text>
                </HStack>
              )}
            </FormControl>

            <Alert status="info" borderRadius="md">
              <AlertIcon />
              <Text fontSize="sm">
                This action will mark the payment as completed and cannot be
                undone.
              </Text>
            </Alert>
          </VStack>
        )}
      </ModalBody>
      <ModalFooter>
        <HStack spacing={3}>
          <Button
            colorScheme="green"
            leftIcon={<CheckIcon />}
            onClick={handleConfirmPayout}
            isLoading={confirmLoading || uploadingReceipt}
            loadingText={uploadingReceipt ? "Uploading..." : "Confirming..."}
          >
            Confirm Payment
          </Button>
          <Button variant="ghost" onClick={onClose} isDisabled={confirmLoading}>
            Cancel
          </Button>
        </HStack>
      </ModalFooter>
    </ModalContent>
  </Modal>
);

export default PaymentConfirmationModal;