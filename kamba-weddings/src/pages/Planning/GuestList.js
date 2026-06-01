import { useState, useRef, useEffect } from "react";
import {
  Box,
  Container,
  Text,
  VStack,
  Card,
  CardBody,
  CardHeader,
  useDisclosure,
  Flex,
} from "@chakra-ui/react";

// Import components
import GuestListHeader from "./components/GuestListHeader";
import GuestStats from "./components/GuestStats";
import ActionButtons from "./components/ActionButtons";
import BulkActionsBar from "./components/BulkActionsBar";
import SearchAndFilter from "./components/SearchAndFilter";
import GuestListDisplay from "./components/GuestListDisplay";
import GuestForm from "./components/GuestForm";
import SendInvitationModal from "./components/SendInvitationModal";
import ExcelImportModal from "./components/ExcelImportModal";

// Import custom hooks
import { useGuestManagement } from "./hooks/useGuestManagement";
import { useInvitationSender } from "./hooks/useInvitationSender";
import { useBulkInvitations } from "./hooks/useBulkInvitations";
import { useExcelImport } from "./hooks/useExcelImport";

const rsvpStatuses = ["pending", "attending", "declined"];

export default function GuestList() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingGuest, setEditingGuest] = useState(null);
  const [selectedInvitation, setSelectedInvitation] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const fileInputRef = useRef(null);
  const contactsFileInputRef = useRef(null);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isSendModalOpen,
    onOpen: onSendModalOpen,
    onClose: onSendModalClose,
  } = useDisclosure();

  // Use custom hooks
  const {
    guests,
    invitations,
    loading,
    loadData,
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
    isBulkCreating,
    bulkProgress,
    toggleGuestSelection,
    selectAllGuests,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    sendBulkSMS,
    createBulkInvitations,
    bulkDeleteGuests,
    bulkUpdateRSVP,
    bulkExportCSV,
    bulkEmail,
  } = useBulkInvitations(guests, createGuestInvitation, markInvitationSent);

  // Excel import functionality
  const {
    isImporting,
    importPreview,
    showPreview,
    duplicateHandling,
    setDuplicateHandling,
    duplicates,
    importProgress,
    downloadExcelTemplate,
    handleFileUpload,
    handleVCardUpload,
    importFromPhonebook,
    confirmImport,
    cancelImport,
  } = useExcelImport(addGuestToFirestore, updateGuestInFirestore, guests, createGuestInvitation, loadData);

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

  // Pagination calculations
  const totalPages = Math.ceil(filteredGuests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedGuests = filteredGuests.slice(startIndex, endIndex);

  // Reset to page 1 when search or filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterStatus]);

  // Pagination handlers
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Scroll to top of guest list
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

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

  const handleContactFileInputChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      handleVCardUpload(file);
    }
    event.target.value = "";
  };

  const handleImportPhonebook = () => {
    importFromPhonebook(() => contactsFileInputRef.current?.click());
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
        <GuestListHeader />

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
                <Text fontWeight="bold" fontSize="lg">
                  Guest Management
                </Text>
                <Text color="gray.600" fontSize="sm">
                  Add guests and send invitations
                </Text>
              </Box>
              <ActionButtons
                fileInputRef={fileInputRef}
                contactsFileInputRef={contactsFileInputRef}
                onDownloadTemplate={downloadExcelTemplate}
                onAddGuest={onOpen}
                onFileInputChange={handleFileInputChange}
                onImportPhonebook={handleImportPhonebook}
                onContactFileInputChange={handleContactFileInputChange}
              />
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <VStack spacing={4} align="stretch">
              {/* Bulk Actions - Show when guests are selected */}
              <BulkActionsBar
                selectedCount={selectedGuests.length}
                isBulkCreating={isBulkCreating}
                isBulkSending={isBulkSending}
                bulkProgress={bulkProgress}
                onCreateInvitations={() => createBulkInvitations(invitations)}
                onSendBulkSMS={() => sendBulkSMS(invitations)}
                onBulkDelete={() => bulkDeleteGuests(deleteGuestFromFirestore)}
                onBulkUpdateRSVP={(status) => bulkUpdateRSVP(status, updateRSVP)}
                onBulkExport={bulkExportCSV}
                onBulkEmail={bulkEmail}
                onClearSelection={clearSelection}
              />

              {/* Search and Filter */}
              <SearchAndFilter
                searchTerm={searchTerm}
                filterStatus={filterStatus}
                rsvpStatuses={rsvpStatuses}
                onSearchChange={setSearchTerm}
                onFilterChange={setFilterStatus}
              />
            </VStack>
          </CardBody>
        </Card>

        {/* Guest List */}
        <GuestListDisplay
          paginatedGuests={paginatedGuests}
          filteredGuests={filteredGuests}
          currentPage={currentPage}
          totalPages={totalPages}
          itemsPerPage={itemsPerPage}
          rsvpStatuses={rsvpStatuses}
          // Pagination handlers
          onPageChange={handlePageChange}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          // Guest action handlers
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
          importProgress={importProgress}
          duplicateHandling={duplicateHandling}
          setDuplicateHandling={setDuplicateHandling}
          duplicates={duplicates}
          onConfirmImport={handleImportConfirm}
          onCancelImport={handleImportCancel}
        />
      </VStack>
    </Container>
  );
}
