import {
  Card,
  CardBody,
  CardHeader,
  HStack,
  Heading,
  Text,
  VStack,
  useBreakpointValue,
} from "@chakra-ui/react";
import GuestCard from "./GuestCard";
import GuestTable from "./GuestTable";
import Pagination from "./Pagination";

export default function GuestListDisplay({
  paginatedGuests,
  filteredGuests,
  currentPage,
  totalPages,
  itemsPerPage,
  rsvpStatuses,
  // Pagination handlers
  onPageChange,
  onPreviousPage,
  onNextPage,
  // Guest action handlers
  getGuestInvitation,
  onEditGuest,
  onDeleteGuest,
  onUpdateRSVP,
  onCreateInvitation,
  onSendInvitation,
  onCopyInvitationLink,
  onRemoveInvitation,
  // Bulk selection props
  selectedGuests,
  onToggleGuestSelection,
  isAllSelected,
  isSomeSelected,
  onSelectAll,
  onClearSelection,
}) {
  const isDesktop = useBreakpointValue({ base: false, md: true });
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  return (
    <Card>
      <CardHeader>
        <HStack justify="space-between" align="center">
          <Heading size="md">Guest Details</Heading>
          <Text fontSize="sm" color="gray.600">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredGuests.length)}{" "}
            of {filteredGuests.length}
          </Text>
        </HStack>
      </CardHeader>
      <CardBody>
        {isDesktop ? (
          <GuestTable
            guests={paginatedGuests}
            getGuestInvitation={getGuestInvitation}
            onEditGuest={onEditGuest}
            onDeleteGuest={onDeleteGuest}
            onUpdateRSVP={onUpdateRSVP}
            onCreateInvitation={onCreateInvitation}
            onSendInvitation={onSendInvitation}
            onCopyInvitationLink={onCopyInvitationLink}
            onRemoveInvitation={onRemoveInvitation}
            // Bulk selection props
            selectedGuests={selectedGuests}
            onToggleGuestSelection={onToggleGuestSelection}
            isAllSelected={isAllSelected}
            isSomeSelected={isSomeSelected}
            onSelectAll={onSelectAll}
            onClearSelection={onClearSelection}
          />
        ) : (
          <VStack spacing={4} align="stretch">
            {paginatedGuests.map((guest) => (
              <GuestCard
                key={guest.id}
                guest={guest}
                invitation={getGuestInvitation(guest.id)}
                rsvpStatuses={rsvpStatuses}
                onEditGuest={onEditGuest}
                onDeleteGuest={onDeleteGuest}
                onUpdateRSVP={onUpdateRSVP}
                onCreateInvitation={onCreateInvitation}
                onSendInvitation={onSendInvitation}
                onCopyInvitationLink={onCopyInvitationLink}
                onRemoveInvitation={onRemoveInvitation}
                // Bulk selection props
                isSelected={selectedGuests.includes(guest.id)}
                onToggleSelection={onToggleGuestSelection}
              />
            ))}
          </VStack>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onPreviousPage={onPreviousPage}
          onNextPage={onNextPage}
        />
      </CardBody>
    </Card>
  );
}
