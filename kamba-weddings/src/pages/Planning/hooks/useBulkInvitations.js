import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useWedding } from "../../../contexts/WeddingContext";

export function useBulkInvitations(
  guests,
  createGuestInvitation,
  markInvitationSent
) {
  const [selectedGuests, setSelectedGuests] = useState([]);
  const [isBulkSending, setIsBulkSending] = useState(false);
  const toast = useToast();
  const { currentWedding } = useWedding();

  // Toggle single guest selection
  const toggleGuestSelection = (guestId) => {
    setSelectedGuests((prev) =>
      prev.includes(guestId)
        ? prev.filter((id) => id !== guestId)
        : [...prev, guestId]
    );
  };

  // Select all guests
  const selectAllGuests = () => {
    setSelectedGuests(guests.map((guest) => guest.id));
  };

  // Clear all selections
  const clearSelection = () => {
    setSelectedGuests([]);
  };

  // Check if all guests are selected
  const isAllSelected =
    selectedGuests.length === guests.length && guests.length > 0;

  // Check if some guests are selected
  const isSomeSelected =
    selectedGuests.length > 0 && selectedGuests.length < guests.length;

  // Get selected guest data
  const getSelectedGuestsData = () => {
    return guests.filter((guest) => selectedGuests.includes(guest.id));
  };

  // Generate SMS message for a guest
  const generateSMSMessage = (guest, invitationUrl) => {
    return `Hi ${guest.name}! You're invited to ${
      currentWedding?.couple || "our"
    } wedding! View your invitation: ${invitationUrl} Please RSVP. - ${
      currentWedding?.couple || "The Happy Couple"
    }`;
  };

  // Send bulk SMS invitations
  const sendBulkSMS = async (invitations) => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to send invitations to",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsBulkSending(true);
    let successCount = 0;
    let errorCount = 0;

    try {
      const selectedGuestsData = getSelectedGuestsData();

      for (const guest of selectedGuestsData) {
        try {
          // Find or create invitation
          let invitation = invitations.find((inv) => inv.guestId === guest.id);

          if (!invitation) {
            const invitationId = await createGuestInvitation(guest.id);
            invitation = {
              id: invitationId,
              guestId: guest.id,
              status: "pending",
            };
          }

          // Check if guest has phone number
          if (!guest.phone) {
            errorCount++;
            continue;
          }

          // Clean phone number
          let cleanPhone = guest.phone.replace(/\D/g, "");
          if (cleanPhone.length === 10 && !cleanPhone.startsWith("26")) {
            cleanPhone = "26" + cleanPhone; // Add Zambia country code
          }

          if (cleanPhone.length < 10) {
            errorCount++;
            continue;
          }

          // Generate invitation URL and SMS message
          const invitationUrl = `${window.location.origin}/invitation/${invitation.id}`;
          const message = generateSMSMessage(guest, invitationUrl);

          // Create SMS URL (tel: for iOS/Android)
          const smsUrl = `sms:${cleanPhone}?body=${encodeURIComponent(
            message
          )}`;

          // For bulk sending, we'll collect all SMS URLs and open them sequentially
          // In a real implementation, you might use a proper SMS service
          window.open(smsUrl, "_blank");

          // Mark invitation as sent
          await markInvitationSent(invitation.id, "sms");
          successCount++;

          // Add small delay between SMS opens to prevent overwhelming the system
          await new Promise((resolve) => setTimeout(resolve, 1000));
        } catch (error) {
          console.error(`Error sending invitation to ${guest.name}:`, error);
          errorCount++;
        }
      }

      // Show result toast
      if (successCount > 0) {
        toast({
          title: "Bulk SMS initiated",
          description: `${successCount} SMS clients opened successfully${
            errorCount > 0 ? `, ${errorCount} failed` : ""
          }`,
          status: successCount > errorCount ? "success" : "warning",
          duration: 5000,
          isClosable: true,
        });
      } else {
        toast({
          title: "Bulk SMS failed",
          description: "No SMS messages could be sent. Check phone numbers.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }

      // Clear selection after sending
      clearSelection();
    } catch (error) {
      toast({
        title: "Error sending bulk SMS",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsBulkSending(false);
    }
  };

  return {
    selectedGuests,
    isBulkSending,
    toggleGuestSelection,
    selectAllGuests,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    getSelectedGuestsData,
    sendBulkSMS,
  };
}
