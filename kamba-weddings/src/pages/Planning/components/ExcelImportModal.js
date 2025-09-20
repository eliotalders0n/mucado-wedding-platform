import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  VStack,
  HStack,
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
  Box,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import { CheckIcon, WarningIcon } from "@chakra-ui/icons";

export default function ExcelImportModal({
  isOpen,
  onClose,
  importPreview,
  isImporting,
  onConfirmImport,
  onCancelImport,
}) {
  const validGuests = importPreview.filter(
    (guest) => guest.name.trim() && guest.email.trim()
  );

  const invalidGuests = importPreview.filter(
    (guest) => !guest.name.trim() || !guest.email.trim()
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl">
      <ModalOverlay />
      <ModalContent maxH="80vh">
        <ModalHeader>Import Guest List Preview</ModalHeader>
        <ModalCloseButton />
        <ModalBody overflowY="auto">
          <VStack spacing={4} align="stretch">
            {/* Summary */}
            <HStack spacing={4}>
              <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                <CheckIcon mr={2} />
                {validGuests.length} Valid
              </Badge>
              {invalidGuests.length > 0 && (
                <Badge colorScheme="red" fontSize="md" px={3} py={1}>
                  <WarningIcon mr={2} />
                  {invalidGuests.length} Invalid
                </Badge>
              )}
            </HStack>

            {/* Warnings */}
            {invalidGuests.length > 0 && (
              <Alert status="warning">
                <AlertIcon />
                <Box>
                  <AlertTitle>Invalid guests found!</AlertTitle>
                  <AlertDescription>
                    {invalidGuests.length} guests have missing required fields
                    (name or email) and will be skipped.
                  </AlertDescription>
                </Box>
              </Alert>
            )}

            {/* Preview Table */}
            <TableContainer maxH="400px" overflowY="auto">
              <Table variant="simple" size="sm">
                <Thead position="sticky" top={0} bg="white" zIndex={1}>
                  <Tr>
                    <Th>Status</Th>
                    <Th>Name</Th>
                    <Th>Email</Th>
                    <Th>Phone</Th>
                    <Th>RSVP Status</Th>
                    <Th>Plus One</Th>
                    <Th>Dietary</Th>
                    <Th>Notes</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {importPreview.map((guest, index) => {
                    const isValid = guest.name.trim() && guest.email.trim();
                    return (
                      <Tr key={index} bg={isValid ? "transparent" : "red.50"}>
                        <Td>
                          {isValid ? (
                            <CheckIcon color="green.500" />
                          ) : (
                            <WarningIcon color="red.500" />
                          )}
                        </Td>
                        <Td>
                          <Text
                            color={guest.name.trim() ? "inherit" : "red.500"}
                            fontWeight={guest.name.trim() ? "normal" : "bold"}
                          >
                            {guest.name || "MISSING NAME"}
                          </Text>
                        </Td>
                        <Td>
                          <Text
                            color={guest.email.trim() ? "inherit" : "red.500"}
                            fontWeight={guest.email.trim() ? "normal" : "bold"}
                          >
                            {guest.email || "MISSING EMAIL"}
                          </Text>
                        </Td>
                        <Td>{guest.phone}</Td>
                        <Td>
                          <Badge
                            colorScheme={
                              guest.rsvpStatus === "attending"
                                ? "green"
                                : guest.rsvpStatus === "declined"
                                ? "red"
                                : "gray"
                            }
                            size="sm"
                          >
                            {guest.rsvpStatus}
                          </Badge>
                        </Td>
                        <Td>
                          <VStack align="start" spacing={1}>
                            <Badge
                              colorScheme={guest.plusOne ? "green" : "gray"}
                              size="sm"
                            >
                              {guest.plusOne ? "Yes" : "No"}
                            </Badge>
                            {guest.plusOne && guest.plusOneDetails?.name && (
                              <Text fontSize="xs" color="gray.600">
                                {guest.plusOneDetails.name}
                              </Text>
                            )}
                          </VStack>
                        </Td>
                        <Td>
                          <Text fontSize="sm">
                            {guest.dietaryRestrictions}
                            {guest.plusOne &&
                              guest.plusOneDetails?.dietaryRestrictions !==
                                "none" && (
                                <Text fontSize="xs" color="gray.600">
                                  +1: {guest.plusOneDetails.dietaryRestrictions}
                                </Text>
                              )}
                          </Text>
                        </Td>
                        <Td>
                          <Text fontSize="xs" maxW="200px" isTruncated>
                            {guest.notes}
                          </Text>
                        </Td>
                      </Tr>
                    );
                  })}
                </Tbody>
              </Table>
            </TableContainer>

            {/* Import Summary */}
            <Box p={3} bg="gray.50" rounded="md">
              <Text fontSize="sm" color="gray.700">
                <strong>Import Summary:</strong>
                <br />• {validGuests.length} guests will be imported
                <br />• {invalidGuests.length} guests will be skipped due to
                missing required fields
                <br />• Each guest with plus one details will have their
                companion information saved
              </Text>
            </Box>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onCancelImport}>
            Cancel
          </Button>
          <Button
            colorScheme="blue"
            onClick={onConfirmImport}
            isLoading={isImporting}
            loadingText="Importing..."
            isDisabled={validGuests.length === 0}
          >
            Import {validGuests.length} Guest
            {validGuests.length !== 1 ? "s" : ""}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
