import { useState, useRef } from "react";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  Select,
  useDisclosure,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useBreakpointValue,
  Flex,
  Stack,
  Badge,
  useToast,
} from "@chakra-ui/react";
import {
  AddIcon,
  ChevronDownIcon,
  AttachmentIcon,
  ChatIcon,
  DownloadIcon,
} from "@chakra-ui/icons";

// Import new components
import GuestStats from "./components/GuestStats";
import GuestCard from "./components/GuestCard";
import GuestTable from "./components/GuestTable";
import GuestForm from "./components/GuestForm";
import SendInvitationModal from "./components/SendInvitationModal";
import ExcelImportModal from "./components/ExcelImportModal";

// Import custom hooks
import { useGuestManagement } from "./hooks/useGuestManagement";
import { useInvitationSender } from "./hooks/useInvitationSender";
import { useBulkInvitations } from "./hooks/useBulkInvitations";
import { useExcelImport } from "./hooks/useExcelImport";

const rsvpStatuses = ["pending", "attending", "declined", "maybe"];

export default function GuestList() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingGuest, setEditingGuest] = useState(null);
  const [selectedInvitation, setSelectedInvitation] = useState(null);
  const fileInputRef = useRef(null);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isSendModalOpen,
    onOpen: onSendModalOpen,
    onClose: onSendModalClose,
  } = useDisclosure();

  const isDesktop = useBreakpointValue({ base: false, md: true });

  // Use custom hooks
  const {
    guests,
    invitations,
    loading,
    addGuestToFirestore,
    updateGuestInFirestore,
    deleteGuestFromFirestore,
    updateRSVP,
    getGuestInvitation,
    createGuestInvitation,
    markInvitationSent,
    copyInvitationLink,
    removeInvitation,
  } = useGuestManagement();

  const { sendViaWhatsApp, sendViaEmail } =
    useInvitationSender(markInvitationSent);

  // Bulk invitation management
  const {
    selectedGuests,
    isBulkSending,
    toggleGuestSelection,
    selectAllGuests,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    sendBulkSMS,
  } = useBulkInvitations(guests, createGuestInvitation, markInvitationSent);

  // Excel import functionality
  const {
    isImporting,
    importPreview,
    showPreview,
    downloadExcelTemplate,
    handleFileUpload,
    confirmImport,
    cancelImport,
  } = useExcelImport(addGuestToFirestore);

  // Filter guests based on search and status
  const filteredGuests = guests.filter((guest) => {
    const matchesFilter =
      filterStatus === "all" || guest.rsvpStatus === filterStatus;
    const matchesSearch =
      searchTerm === "" ||
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Guest form handlers
  const handleAddGuest = async (guestData) => {
    try {
      await addGuestToFirestore(guestData);
      onClose();
    } catch (error) {
      // Error handled in hook
    }
  };

  const handleEditGuest = (guest) => {
    setEditingGuest(guest);
    onOpen();
  };

  const handleUpdateGuest = async (guestData) => {
    if (!editingGuest) return;
    try {
      await updateGuestInFirestore(editingGuest.id, guestData);
      setEditingGuest(null);
      onClose();
    } catch (error) {
      // Error handled in hook
    }
  };

  const handleFormSubmit = (guestData) => {
    if (editingGuest) {
      handleUpdateGuest(guestData);
    } else {
      handleAddGuest(guestData);
    }
  };

  const handleFormClose = () => {
    setEditingGuest(null);
    onClose();
  };

  // Invitation handlers
  const handleSendInvitation = (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    const guest = guests.find((g) => g.id === invitation?.guestId);
    setSelectedInvitation({ ...invitation, guest });
    onSendModalOpen();
  };

  const handleSendViaWhatsApp = async (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    const guest = guests.find((g) => g.id === invitation?.guestId);
    await sendViaWhatsApp(invitationId, guest);
    onSendModalClose();
  };

  const handleSendViaEmail = async (invitationId) => {
    const invitation = invitations.find((inv) => inv.id === invitationId);
    const guest = guests.find((g) => g.id === invitation?.guestId);
    await sendViaEmail(invitationId, guest);
    onSendModalClose();
  };

  // Excel import handlers
  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
    // Reset input value to allow same file selection
    event.target.value = "";
  };

  const handleImportConfirm = async () => {
    await confirmImport();
  };

  const handleImportCancel = () => {
    cancelImport();
  };

  if (loading) {
    return (
      <Container maxW="7xl" py={8}>
        <Text>Loading guest list...</Text>
      </Container>
    );
  }

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        {/* Header */}
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>
            Guest List Management
          </Heading>
          <Text color="gray.600">
            Manage your wedding guest list, track RSVPs, and organize seating
          </Text>
        </Box>

        {/* Statistics */}
        <GuestStats guests={guests} />

        {/* Controls */}
        <Card>
          <CardHeader>
            <Flex
              justify="space-between"
              align={{ base: "flex-start", sm: "center" }}
              direction={{ base: "column", sm: "row" }}
              gap={2}
            >
              <Box>
                <Heading size="md">Guest Management</Heading>
                <Text color="gray.600" fontSize="sm">
                  Add guests and send invitations
                </Text>
              </Box>
              <HStack wrap="wrap" justify="flex-end" spacing={2}>
                <Button
                  leftIcon={<DownloadIcon />}
                  colorScheme="gold"
                  variant={"outline"}
                  onClick={downloadExcelTemplate}
                  size="sm"
                >
                  Download Excel Template
                </Button>
                {/* Import/Export Menu */}
                <Menu>
                  <MenuButton
                    as={Button}
                    rightIcon={<ChevronDownIcon />}
                    leftIcon={<AttachmentIcon />}
                    colorScheme="gold"
                    variant="outline"
                    size="sm"
                  >
                    Import/Export
                  </MenuButton>
                  <MenuList>
                    <MenuItem onClick={() => fileInputRef.current?.click()}>
                      Import from Excel/CSV
                    </MenuItem>
                    <MenuItem onClick={() => {}}>Export as CSV</MenuItem>
                  </MenuList>
                </Menu>

                <Button
                  leftIcon={<AddIcon />}
                  colorScheme="gold"
                  onClick={onOpen}
                  size="sm"
                >
                  Add Guest
                </Button>

                {/* Hidden file input for Excel import */}
                <Input
                  type="file"
                  ref={fileInputRef}
                  accept=".csv,.xlsx,.xls"
                  onChange={handleFileInputChange}
                  display="none"
                />
              </HStack>
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <VStack spacing={4} align="stretch">
              {/* Bulk Actions - Show when guests are selected */}
              {selectedGuests.length > 0 && (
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
                    {selectedGuests.length} selected
                  </Badge>
                  <HStack spacing={2}>
                    <Button
                      leftIcon={<ChatIcon />}
                      colorScheme="blue"
                      variant="outline"
                      size="sm"
                      onClick={() => sendBulkSMS(invitations)}
                      isLoading={isBulkSending}
                      loadingText="Sending..."
                    >
                      Bulk SMS
                    </Button>
                    <Button variant="ghost" size="sm" onClick={clearSelection}>
                      Clear
                    </Button>
                  </HStack>
                </HStack>
              )}

              {/* Search and Filter */}
              <Stack direction={{ base: "column", md: "row" }} spacing={4}>
                <Input
                  placeholder="Search guests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Status</option>
                  {rsvpStatuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </Stack>
            </VStack>
          </CardBody>
        </Card>

        {/* Guest List */}
        <Card>
          <CardHeader>
            <Heading size="md">Guest Details</Heading>
          </CardHeader>
          <CardBody>
            {isDesktop ? (
              <GuestTable
                guests={filteredGuests}
                getGuestInvitation={getGuestInvitation}
                onEditGuest={handleEditGuest}
                onDeleteGuest={deleteGuestFromFirestore}
                onUpdateRSVP={updateRSVP}
                onCreateInvitation={createGuestInvitation}
                onSendInvitation={handleSendInvitation}
                onCopyInvitationLink={copyInvitationLink}
                onRemoveInvitation={removeInvitation}
                // Bulk selection props
                selectedGuests={selectedGuests}
                onToggleGuestSelection={toggleGuestSelection}
                isAllSelected={isAllSelected}
                isSomeSelected={isSomeSelected}
                onSelectAll={selectAllGuests}
                onClearSelection={clearSelection}
              />
            ) : (
              <VStack spacing={4} align="stretch">
                {filteredGuests.map((guest) => (
                  <GuestCard
                    key={guest.id}
                    guest={guest}
                    invitation={getGuestInvitation(guest.id)}
                    rsvpStatuses={rsvpStatuses}
                    onEditGuest={handleEditGuest}
                    onDeleteGuest={deleteGuestFromFirestore}
                    onUpdateRSVP={updateRSVP}
                    onCreateInvitation={createGuestInvitation}
                    onSendInvitation={handleSendInvitation}
                    onCopyInvitationLink={copyInvitationLink}
                    onRemoveInvitation={removeInvitation}
                    // Bulk selection props
                    isSelected={selectedGuests.includes(guest.id)}
                    onToggleSelection={toggleGuestSelection}
                  />
                ))}
              </VStack>
            )}
          </CardBody>
        </Card>

        {/* Guest Form Modal */}
        <GuestForm
          isOpen={isOpen}
          onClose={handleFormClose}
          guest={editingGuest}
          onSubmit={handleFormSubmit}
          isEditing={!!editingGuest}
        />

        {/* Send Invitation Modal */}
        <SendInvitationModal
          isOpen={isSendModalOpen}
          onClose={onSendModalClose}
          invitation={selectedInvitation}
          guest={selectedInvitation?.guest}
          onSendViaWhatsApp={handleSendViaWhatsApp}
          onSendViaEmail={handleSendViaEmail}
        />

        {/* Excel Import Modal */}
        <ExcelImportModal
          isOpen={showPreview}
          onClose={handleImportCancel}
          importPreview={importPreview}
          isImporting={isImporting}
          onConfirmImport={handleImportConfirm}
          onCancelImport={handleImportCancel}
        />
      </VStack>
    </Container>
  );
}
