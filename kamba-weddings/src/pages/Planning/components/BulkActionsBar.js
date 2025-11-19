import {
  VStack,
  HStack,
  Badge,
  Button,
  Box,
  Text,
  Progress,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
} from "@chakra-ui/react";
import {
  EmailIcon,
  ChatIcon,
  ChevronDownIcon,
  DownloadIcon,
  DeleteIcon,
  CheckIcon
} from "@chakra-ui/icons";

export default function BulkActionsBar({
  selectedCount,
  isBulkCreating,
  isBulkSending,
  bulkProgress,
  onCreateInvitations,
  onSendBulkSMS,
  onBulkDelete,
  onBulkUpdateRSVP,
  onBulkExport,
  onBulkEmail,
  onClearSelection,
}) {
  if (selectedCount === 0) {
    return null;
  }

  return (
    <VStack spacing={3} align="stretch">
      <HStack
        wrap="wrap"
        justify="space-between"
        p={3}
        bg="blue.50"
        rounded="md"
        border="1px solid"
        borderColor="blue.200"
      >
        <Badge colorScheme="blue" fontSize="sm" px={2} py={1}>
          {selectedCount} guest{selectedCount !== 1 ? "s" : ""} selected
        </Badge>
        <HStack spacing={2} wrap="wrap">
          {/* Invitation Actions */}
          <Button
            leftIcon={<EmailIcon />}
            colorScheme="gold"
            variant="outline"
            size="sm"
            onClick={onCreateInvitations}
            isLoading={isBulkCreating}
            loadingText={
              bulkProgress.total > 0
                ? `${bulkProgress.current}/${bulkProgress.total}`
                : "Processing..."
            }
          >
            Create Invitations
          </Button>

          {/* Communication Menu */}
          <Menu>
            <MenuButton
              as={Button}
              rightIcon={<ChevronDownIcon />}
              leftIcon={<ChatIcon />}
              colorScheme="blue"
              variant="outline"
              size="sm"
              isLoading={isBulkSending}
            >
              Send
            </MenuButton>
            <MenuList>
              <MenuItem icon={<ChatIcon />} onClick={onSendBulkSMS}>
                Send SMS
              </MenuItem>
              <MenuItem icon={<EmailIcon />} onClick={onBulkEmail}>
                Open Email Client
              </MenuItem>
            </MenuList>
          </Menu>

          {/* RSVP Actions Menu */}
          <Menu>
            <MenuButton
              as={Button}
              rightIcon={<ChevronDownIcon />}
              leftIcon={<CheckIcon />}
              colorScheme="green"
              variant="outline"
              size="sm"
            >
              Update RSVP
            </MenuButton>
            <MenuList>
              <MenuItem onClick={() => onBulkUpdateRSVP("attending")}>
                Mark as Attending
              </MenuItem>
              <MenuItem onClick={() => onBulkUpdateRSVP("declined")}>
                Mark as Declined
              </MenuItem>
              <MenuItem onClick={() => onBulkUpdateRSVP("pending")}>
                Mark as Pending
              </MenuItem>
            </MenuList>
          </Menu>

          {/* Export */}
          <Button
            leftIcon={<DownloadIcon />}
            colorScheme="purple"
            variant="outline"
            size="sm"
            onClick={onBulkExport}
          >
            Export CSV
          </Button>

          {/* Delete */}
          <Button
            leftIcon={<DeleteIcon />}
            colorScheme="red"
            variant="outline"
            size="sm"
            onClick={onBulkDelete}
          >
            Delete
          </Button>

          {/* Clear Selection */}
          <Button variant="ghost" size="sm" onClick={onClearSelection}>
            Clear Selection
          </Button>
        </HStack>
      </HStack>

      {/* Progress Bar for Bulk Create */}
      {isBulkCreating && bulkProgress.total > 0 && (
        <Box p={3} bg="gray.50" rounded="md">
          <HStack justify="space-between" mb={2}>
            <Text fontSize="sm" fontWeight="medium">
              Creating invitations...
            </Text>
            <Text fontSize="sm" color="gray.600">
              {bulkProgress.current} / {bulkProgress.total}
            </Text>
          </HStack>
          <Progress
            value={(bulkProgress.current / bulkProgress.total) * 100}
            size="md"
            colorScheme="gold"
            hasStripe
            isAnimated
            borderRadius="md"
          />
        </Box>
      )}
    </VStack>
  );
}
