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
  Radio,
  RadioGroup,
  Stack,
  Progress,
} from "@chakra-ui/react";
import { CheckIcon, WarningIcon, RepeatIcon } from "@chakra-ui/icons";

export default function ExcelImportModal({
  isOpen,
  onClose,
  importPreview,
  isImporting,
  importProgress = { current: 0, total: 0 },
  duplicateHandling,
  setDuplicateHandling,
  duplicates = [],
  onConfirmImport,
  onCancelImport,
}) {
  const validGuests = importPreview.filter(
    (guest) => guest.name.trim() && guest.email.trim()
  );

  const invalidGuests = importPreview.filter(
    (guest) => !guest.name.trim() || !guest.email.trim()
  );

  const duplicateGuests = importPreview.filter((guest) => guest.isDuplicate);
  const newGuests = importPreview.filter((guest) => !guest.isDuplicate && guest.name.trim() && guest.email.trim());

  // Calculate progress percentage
  const progressPercentage = importProgress.total > 0
    ? (importProgress.current / importProgress.total) * 100
    : 0;

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="6xl" closeOnOverlayClick={!isImporting}>
      <ModalOverlay />
      <ModalContent maxH="80vh">
        <ModalHeader>Import Guest List Preview</ModalHeader>
        <ModalCloseButton isDisabled={isImporting} />
        <ModalBody overflowY="auto">
          <VStack spacing={4} align="stretch">
            {/* Summary */}
            <HStack spacing={4} wrap="wrap">
              <Badge colorScheme="green" fontSize="md" px={3} py={1}>
                <CheckIcon mr={2} />
                {newGuests.length} New
              </Badge>
              {duplicateGuests.length > 0 && (
                <Badge colorScheme="orange" fontSize="md" px={3} py={1}>
                  <RepeatIcon mr={2} />
                  {duplicateGuests.length} Duplicate{duplicateGuests.length !== 1 ? "s" : ""}
                </Badge>
              )}
              {invalidGuests.length > 0 && (
                <Badge colorScheme="red" fontSize="md" px={3} py={1}>
                  <WarningIcon mr={2} />
                  {invalidGuests.length} Invalid
                </Badge>
              )}
            </HStack>

            {/* Progress Bar */}
            {isImporting && importProgress.total > 0 && (
              <Box>
                <HStack justify="space-between" mb={2}>
                  <Text fontSize="sm" fontWeight="medium">
                    Importing guests...
                  </Text>
                  <Text fontSize="sm" color="gray.600">
                    {importProgress.current} / {importProgress.total}
                  </Text>
                </HStack>
                <Progress
                  value={progressPercentage}
                  size="lg"
                  colorScheme="blue"
                  hasStripe
                  isAnimated
                  borderRadius="md"
                />
              </Box>
            )}

            {/* Duplicate Handling Options */}
            {duplicateGuests.length > 0 && !isImporting && (
              <Alert status="info">
                <AlertIcon />
                <Box flex="1">
                  <AlertTitle>Duplicates detected (matched by phone number)</AlertTitle>
                  <AlertDescription>
                    <VStack align="stretch" spacing={2} mt={2}>
                      <Text fontSize="sm">
                        {duplicateGuests.length} guest{duplicateGuests.length !== 1 ? "s" : ""} already exist in your database. Choose how to handle:
                      </Text>
                      <RadioGroup value={duplicateHandling} onChange={setDuplicateHandling} isDisabled={isImporting}>
                        <Stack direction="row" spacing={4}>
                          <Radio value="skip" colorScheme="blue" isDisabled={isImporting}>
                            <Text fontSize="sm">
                              <strong>Skip</strong> - Keep existing data
                            </Text>
                          </Radio>
                          <Radio value="overwrite" colorScheme="orange" isDisabled={isImporting}>
                            <Text fontSize="sm">
                              <strong>Overwrite</strong> - Replace with imported data
                            </Text>
                          </Radio>
                        </Stack>
                      </RadioGroup>
                    </VStack>
                  </AlertDescription>
                </Box>
              </Alert>
            )}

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
                    const isDuplicate = guest.isDuplicate;

                    // Determine background color
                    let bgColor = "transparent";
                    if (!isValid) bgColor = "red.50";
                    else if (isDuplicate) bgColor = "orange.50";

                    return (
                      <Tr key={index} bg={bgColor}>
                        <Td>
                          {!isValid ? (
                            <WarningIcon color="red.500" />
                          ) : isDuplicate ? (
                            <RepeatIcon color="orange.500" />
                          ) : (
                            <CheckIcon color="green.500" />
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
                <br />• {newGuests.length} new guest{newGuests.length !== 1 ? "s" : ""} will be added
                {duplicateGuests.length > 0 && (
                  <>
                    <br />• {duplicateGuests.length} duplicate{duplicateGuests.length !== 1 ? "s" : ""} will be{" "}
                    {duplicateHandling === "skip" ? "skipped" : "overwritten"}
                  </>
                )}
                {invalidGuests.length > 0 && (
                  <>
                    <br />• {invalidGuests.length} guest{invalidGuests.length !== 1 ? "s" : ""} will be skipped due to missing required fields
                  </>
                )}
                <br />• Each guest with plus one details will have their companion information saved
              </Text>
            </Box>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onCancelImport} isDisabled={isImporting}>
            Cancel
          </Button>
          <Button
            colorScheme="blue"
            onClick={onConfirmImport}
            isLoading={isImporting}
            loadingText={importProgress.total > 0 ? `${importProgress.current}/${importProgress.total}` : "Starting..."}
            isDisabled={isImporting || (newGuests.length === 0 && (duplicateHandling === "skip" || duplicateGuests.length === 0))}
          >
            Import {newGuests.length} New
            {duplicateGuests.length > 0 && duplicateHandling === "overwrite" &&
              `, Update ${duplicateGuests.length}`}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
