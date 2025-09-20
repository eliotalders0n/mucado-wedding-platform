import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  VStack,
  Text,
  Button,
} from "@chakra-ui/react";
import { ChatIcon, EmailIcon } from "@chakra-ui/icons";

export default function SendInvitationModal({
  isOpen,
  onClose,
  invitation,
  guest,
  onSendViaWhatsApp,
  onSendViaEmail,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Send Invitation</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          {invitation && guest && (
            <VStack spacing={6} align="stretch">
              <VStack spacing={2} textAlign="center">
                <Text fontSize="lg" fontWeight="600">
                  Send invitation to {guest.name}
                </Text>
                <Text fontSize="sm" color="gray.600">
                  Choose how you'd like to send the invitation
                </Text>
              </VStack>

              <VStack spacing={4} align="stretch">
                <Button
                  size="lg"
                  colorScheme="green"
                  leftIcon={<ChatIcon />}
                  onClick={() => onSendViaWhatsApp(invitation.id)}
                  variant="solid"
                  py={6}
                >
                  Send via WhatsApp
                </Button>

                <Button
                  size="lg"
                  colorScheme="blue"
                  leftIcon={<EmailIcon />}
                  onClick={() => onSendViaEmail(invitation.id)}
                  variant="solid"
                  py={6}
                >
                  Send via Email
                </Button>
              </VStack>

              <Text fontSize="xs" color="gray.500" textAlign="center">
                This will open your WhatsApp or Email app with a pre-written
                message containing the invitation link.
              </Text>
            </VStack>
          )}
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}