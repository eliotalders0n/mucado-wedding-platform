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
  const [isBulkCreating, setIsBulkCreating] = useState(false);
  const [bulkProgress, setBulkProgress] = useState({ current: 0, total: 0 });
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

  // Create bulk invitations for selected guests
  const createBulkInvitations = async (invitations) => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to create invitations for",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsBulkCreating(true);
    setBulkProgress({ current: 0, total: selectedGuests.length });

    let successCount = 0;
    let skippedCount = 0;
    let errorCount = 0;

    try {
      const selectedGuestsData = getSelectedGuestsData();

      for (let i = 0; i < selectedGuestsData.length; i++) {
        const guest = selectedGuestsData[i];
        try {
          // Check if invitation already exists
          const existingInvitation = invitations.find((inv) => inv.guestId === guest.id);

          if (existingInvitation) {
            skippedCount++;
          } else {
            // Create new invitation
            await createGuestInvitation(guest.id);
            successCount++;
          }
        } catch (error) {
          console.error(`Error creating invitation for ${guest.name}:`, error);
          errorCount++;
        }

        // Update progress
        setBulkProgress({ current: i + 1, total: selectedGuestsData.length });
      }

      // Build success message
      let description = [];
      if (successCount > 0) description.push(`${successCount} created`);
      if (skippedCount > 0) description.push(`${skippedCount} already exist`);
      if (errorCount > 0) description.push(`${errorCount} failed`);

      toast({
        title: "Bulk invitation creation completed",
        description: description.join(", "),
        status: errorCount === selectedGuestsData.length ? "error" : "success",
        duration: 5000,
        isClosable: true,
      });

      // Clear selection after creating
      clearSelection();
      setBulkProgress({ current: 0, total: 0 });
    } catch (error) {
      toast({
        title: "Error creating bulk invitations",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      setBulkProgress({ current: 0, total: 0 });
    } finally {
      setIsBulkCreating(false);
    }
  };

  return {
    selectedGuests,
    isBulkSending,
    isBulkCreating,
    bulkProgress,
    toggleGuestSelection,
    selectAllGuests,
    clearSelection,
    isAllSelected,
    isSomeSelected,
    getSelectedGuestsData,
    sendBulkSMS,
    createBulkInvitations,
  };
}
