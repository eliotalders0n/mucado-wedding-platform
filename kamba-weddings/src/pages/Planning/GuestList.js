import { useState, useRef, useEffect } from "react";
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
  Progress,
} from "@chakra-ui/react";
import {
  AddIcon,
  ChevronDownIcon,
  AttachmentIcon,
  ChatIcon,
  DownloadIcon,
  EmailIcon,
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

const rsvpStatuses = ["pending", "attending", "declined"];

export default function GuestList() {
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingGuest, setEditingGuest] = useState(null);
  const [selectedInvitation, setSelectedInvitation] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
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
    isBulkCreating,
    bulkProgress,
    toggleGuestSelection,
    selectAllGuests,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    sendBulkSMS,
    createBulkInvitations,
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
    confirmImport,
    cancelImport,
  } = useExcelImport(addGuestToFirestore, updateGuestInFirestore, guests);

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
                      {selectedGuests.length} selected
                    </Badge>
                    <HStack spacing={2} wrap="wrap">
                      <Button
                        leftIcon={<EmailIcon />}
                        colorScheme="gold"
                        variant="outline"
                        size="sm"
                        onClick={() => createBulkInvitations(invitations)}
                        isLoading={isBulkCreating}
                        loadingText={bulkProgress.total > 0 ? `${bulkProgress.current}/${bulkProgress.total}` : "Creating..."}
                      >
                        Create Invitations
                      </Button>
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
            <HStack justify="space-between" align="center">
              <Heading size="md">Guest Details</Heading>
              <Text fontSize="sm" color="gray.600">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredGuests.length)} of {filteredGuests.length}
              </Text>
            </HStack>
          </CardHeader>
          <CardBody>
            {isDesktop ? (
              <GuestTable
                guests={paginatedGuests}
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
                {paginatedGuests.map((guest) => (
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

            {/* Pagination */}
            {totalPages > 1 && (
              <HStack justify="space-between" align="center" mt={6} pt={6} borderTop="1px solid" borderColor="gray.200">
                <Button
                  onClick={handlePreviousPage}
                  isDisabled={currentPage === 1}
                  size="sm"
                  variant="outline"
                  colorScheme="gold"
                >
                  Previous
                </Button>

                <HStack spacing={2}>
                  {/* Show page numbers */}
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                    // Show first page, last page, current page, and pages around current
                    const showPage =
                      page === 1 ||
                      page === totalPages ||
                      (page >= currentPage - 1 && page <= currentPage + 1);

                    // Show ellipsis
                    const showEllipsisBefore = page === currentPage - 2 && currentPage > 3;
                    const showEllipsisAfter = page === currentPage + 2 && currentPage < totalPages - 2;

                    if (!showPage && !showEllipsisBefore && !showEllipsisAfter) {
                      return null;
                    }

                    if (showEllipsisBefore || showEllipsisAfter) {
                      return (
                        <Text key={`ellipsis-${page}`} px={2} color="gray.500">
                          ...
                        </Text>
                      );
                    }

                    return (
                      <Button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        size="sm"
                        variant={currentPage === page ? "solid" : "outline"}
                        colorScheme="gold"
                        minW="40px"
                      >
                        {page}
                      </Button>
                    );
                  })}
                </HStack>

                <Button
                  onClick={handleNextPage}
                  isDisabled={currentPage === totalPages}
                  size="sm"
                  variant="outline"
                  colorScheme="gold"
                >
                  Next
                </Button>
              </HStack>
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
