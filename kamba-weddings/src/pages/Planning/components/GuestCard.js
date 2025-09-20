import {
  Card,
  CardBody,
  VStack,
  Flex,
  Heading,
  HStack,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  Badge,
  Text,
  Checkbox,
  useToast,
} from "@chakra-ui/react";
import {
  EditIcon,
  DeleteIcon,
  EmailIcon,
  PhoneIcon,
  ChevronDownIcon,
  LinkIcon,
  CopyIcon,
} from "@chakra-ui/icons";

export default function GuestCard({
  guest,
  invitation,
  rsvpStatuses,
  onEditGuest,
  onDeleteGuest,
  onUpdateRSVP,
  onCreateInvitation,
  onSendInvitation,
  onCopyInvitationLink,
  onRemoveInvitation,
  // Bulk selection props
  isSelected = false,
  onToggleSelection,
}) {
  const toast = useToast();

  const getRSVPStatusColor = (status) =>
    ({ attending: "green", declined: "red", pending: "gray" }[status] ||
    "gray");

  return (
    <Card variant="outline">
      <CardBody>
        <VStack align="stretch" spacing={3}>
          <Flex justify="space-between" align="center">
            <HStack>
              <Checkbox
                isChecked={isSelected}
                onChange={() =>
                  onToggleSelection && onToggleSelection(guest.id)
                }
              />
              <Heading size="sm">{guest.name}</Heading>
            </HStack>
            <HStack>
              <IconButton
                icon={<EditIcon />}
                size="sm"
                variant="ghost"
                colorScheme="gold"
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
          </Flex>

          <HStack justify="space-between" align="center">
            <Menu>
              <MenuButton
                as={Button}
                size="xs"
                variant="outline"
                colorScheme={getRSVPStatusColor(guest.rsvpStatus)}
                rightIcon={<ChevronDownIcon />}
              >
                {guest.rsvpStatus}
              </MenuButton>
              <MenuList>
                {rsvpStatuses.map((s) => (
                  <MenuItem key={s} onClick={() => onUpdateRSVP(guest.id, s)}>
                    {s}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>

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
              {invitation ? invitation.status : "no invitation"}
            </Badge>
          </HStack>

          <VStack align="stretch" spacing={1} fontSize="sm">
            <HStack>
              <EmailIcon color="gray.500" /> <Text>{guest.email}</Text>
            </HStack>
            <HStack>
              <PhoneIcon color="gray.500" /> <Text>{guest.phone}</Text>
            </HStack>
          </VStack>

          <VStack align="stretch" spacing={2}>
            <HStack justify="space-between" fontSize="sm">
              <Text>Plus One:</Text>
              <Badge colorScheme={guest.plusOne ? "green" : "gray"}>
                {guest.plusOne ? "Yes" : "No"}
              </Badge>
            </HStack>

            {guest.plusOne && guest.plusOneDetails && (
              <VStack
                align="stretch"
                spacing={1}
                borderLeft="2px solid"
                borderColor="gray.200"
                fontSize="xs"
              >
                <Text fontWeight="600" color="gray.700">
                  Plus One Details:
                </Text>
                {guest.plusOneDetails.name && (
                  <HStack>
                    <Text color="gray.500">Name:</Text>
                    <Text>{guest.plusOneDetails.name}</Text>
                  </HStack>
                )}
                {guest.plusOneDetails.email && (
                  <HStack>
                    <EmailIcon color="gray.400" boxSize={3} />
                    <Text>{guest.plusOneDetails.email}</Text>
                  </HStack>
                )}
                {guest.plusOneDetails.phone && (
                  <HStack>
                    <PhoneIcon color="gray.400" boxSize={3} />
                    <Text>{guest.plusOneDetails.phone}</Text>
                  </HStack>
                )}
                {guest.plusOneDetails.dietaryRestrictions &&
                  guest.plusOneDetails.dietaryRestrictions !== "none" && (
                    <HStack>
                      <Text color="gray.500">Diet:</Text>
                      <Text>{guest.plusOneDetails.dietaryRestrictions}</Text>
                    </HStack>
                  )}
                {guest.plusOneDetails.notes && (
                  <HStack>
                    <Text color="gray.500">Notes:</Text>
                    <Text>{guest.plusOneDetails.notes}</Text>
                  </HStack>
                )}
              </VStack>
            )}
          </VStack>

          <HStack justify="space-between" fontSize="sm">
            <Text>Diet:</Text>
            <Text>{guest.dietaryRestrictions}</Text>
          </HStack>

          <VStack spacing={2}>
            {!invitation ? (
              <Button
                size="xs"
                colorScheme="brand"
                leftIcon={<LinkIcon />}
                onClick={() => onCreateInvitation(guest.id)}
                w="full"
              >
                Create Invitation
              </Button>
            ) : (
              <HStack spacing={2} w="full">
                {invitation.status === "pending" && (
                  <Button
                    size="xs"
                    colorScheme="green"
                    onClick={() => onSendInvitation(invitation.id)}
                    flex={1}
                  >
                    Send
                  </Button>
                )}
                <Button
                  size="xs"
                  variant="outline"
                  leftIcon={<CopyIcon />}
                  onClick={() => onCopyInvitationLink(invitation.id)}
                  flex={1}
                >
                  Copy Link
                </Button>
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
        </VStack>
      </CardBody>
    </Card>
  );
}
