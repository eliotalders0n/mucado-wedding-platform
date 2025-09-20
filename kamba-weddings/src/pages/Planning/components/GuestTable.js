import {
  TableContainer,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  VStack,
  HStack,
  Text,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Badge,
  Button,
  IconButton,
  Checkbox,
} from "@chakra-ui/react";
import {
  EditIcon,
  DeleteIcon,
  EmailIcon,
  PhoneIcon,
  LinkIcon,
  CopyIcon,
} from "@chakra-ui/icons";

const rsvpStatuses = ["pending", "attending", "declined"];

export default function GuestTable({
  guests,
  getGuestInvitation,
  onEditGuest,
  onDeleteGuest,
  onUpdateRSVP,
  onCreateInvitation,
  onSendInvitation,
  onCopyInvitationLink,
  onRemoveInvitation,
  // Bulk selection props
  selectedGuests = [],
  onToggleGuestSelection,
  isAllSelected = false,
  isSomeSelected = false,
  onSelectAll,
  onClearSelection,
}) {
  const getRSVPStatusColor = (status) =>
    ({ attending: "green", declined: "red", pending: "gray" }[status] ||
    "gray");

  return (
    <TableContainer>
      <Table variant="simple" size="sm">
        <Thead>
          <Tr>
            <Th>
              <Checkbox
                isChecked={isAllSelected}
                isIndeterminate={isSomeSelected}
                onChange={(e) => {
                  if (e.target.checked) {
                    onSelectAll();
                  } else {
                    onClearSelection();
                  }
                }}
              />
            </Th>
            <Th>Name</Th>
            <Th>Contact</Th>
            <Th>RSVP Status</Th>
            <Th>Invitation</Th>
            <Th>Plus One</Th>
            <Th>Dietary</Th>
            <Th>Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {guests.map((guest) => {
            const invitation = getGuestInvitation(guest.id);
            return (
              <Tr key={guest.id}>
                <Td>
                  <Checkbox
                    isChecked={selectedGuests.includes(guest.id)}
                    onChange={() => onToggleGuestSelection(guest.id)}
                  />
                </Td>
                <Td>
                  <VStack align="start" spacing={1}>
                    <Text fontWeight="600">{guest.name}</Text>
                    {guest.notes && (
                      <Text fontSize="xs" color="gray.500">
                        {guest.notes}
                      </Text>
                    )}
                  </VStack>
                </Td>
                <Td>
                  <VStack align="start" spacing={1}>
                    <HStack>
                      <EmailIcon />
                      <Text fontSize="xs">{guest.email}</Text>
                    </HStack>
                    <HStack>
                      <PhoneIcon />
                      <Text fontSize="xs">{guest.phone}</Text>
                    </HStack>
                  </VStack>
                </Td>
                <Td>
                  <Menu>
                    <MenuButton
                      as={Badge}
                      colorScheme={getRSVPStatusColor(guest.rsvpStatus)}
                      cursor="pointer"
                    >
                      {guest.rsvpStatus}
                    </MenuButton>
                    <MenuList>
                      {rsvpStatuses.map((s) => (
                        <MenuItem
                          key={s}
                          onClick={() => onUpdateRSVP(guest.id, s)}
                        >
                          {s}
                        </MenuItem>
                      ))}
                    </MenuList>
                  </Menu>
                </Td>
                <Td>
                  <VStack spacing={1}>
                    <Badge
                      colorScheme={
                        invitation
                          ? invitation.status === "sent"
                            ? "green"
                            : invitation.status === "responded"
                            ? "blue"
                            : "yellow"
                          : "gray"
                      }
                      size="sm"
                    >
                      {invitation ? invitation.status : "none"}
                    </Badge>
                    {!invitation ? (
                      <Button
                        size="xs"
                        colorScheme="brand"
                        leftIcon={<LinkIcon />}
                        onClick={() => onCreateInvitation(guest.id)}
                      >
                        Create
                      </Button>
                    ) : (
                      <HStack spacing={1}>
                        {invitation.status === "pending" && (
                          <Button
                            size="xs"
                            colorScheme="green"
                            onClick={() => onSendInvitation(invitation.id)}
                          >
                            Send
                          </Button>
                        )}
                        <IconButton
                          size="xs"
                          variant="outline"
                          icon={<CopyIcon />}
                          onClick={() => onCopyInvitationLink(invitation.id)}
                        />
                        <IconButton
                          size="xs"
                          variant="outline"
                          colorScheme="red"
                          icon={<DeleteIcon />}
                          onClick={() => onRemoveInvitation(invitation.id)}
                        />
                      </HStack>
                    )}
                  </VStack>
                </Td>
                <Td>
                  <VStack align="start" spacing={1}>
                    <Badge colorScheme={guest.plusOne ? "green" : "gray"}>
                      {guest.plusOne ? "Yes" : "No"}
                    </Badge>
                    {guest.plusOne && guest.plusOneDetails?.name && (
                      <Text fontSize="xs" color="gray.600">
                        {guest.plusOneDetails.name}
                      </Text>
                    )}
                  </VStack>
                </Td>
                <Td>{guest.dietaryRestrictions}</Td>
                <Td>
                  <HStack>
                    <IconButton
                      icon={<EditIcon />}
                      size="sm"
                      variant="ghost"
                      onClick={() => onEditGuest(guest)}
                    />
                    <IconButton
                      icon={<DeleteIcon />}
                      size="sm"
                      variant="ghost"
                      colorScheme="red"
                      onClick={() => onDeleteGuest(guest.id)}
                    />
                  </HStack>
                </Td>
              </Tr>
            );
          })}
        </Tbody>
      </Table>
    </TableContainer>
  );
}
