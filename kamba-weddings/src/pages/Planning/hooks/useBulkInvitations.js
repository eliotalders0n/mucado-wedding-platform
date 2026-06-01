import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { useWedding } from "../../../contexts/WeddingContext";
import {
  getEventDisplayName,
  getEventHostName,
} from "../../../data/eventTypes";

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
  const eventName = getEventDisplayName(currentWedding);
  const hostName = getEventHostName(currentWedding) || "The Hosts";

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
    return `Hi ${guest.name}! You're invited to ${eventName}. View your invitation: ${invitationUrl} Please RSVP. - ${hostName}`;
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

  // Bulk delete guests
  const bulkDeleteGuests = async (deleteGuestFromFirestore) => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to delete",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Confirm deletion
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedGuests.length} guest${
        selectedGuests.length > 1 ? "s" : ""
      }? This action cannot be undone.`
    );

    if (!confirmDelete) return;

    setIsBulkCreating(true);
    setBulkProgress({ current: 0, total: selectedGuests.length });

    let successCount = 0;
    let errorCount = 0;

    try {
      for (let i = 0; i < selectedGuests.length; i++) {
        const guestId = selectedGuests[i];
        try {
          await deleteGuestFromFirestore(guestId);
          successCount++;
        } catch (error) {
          console.error(`Error deleting guest ${guestId}:`, error);
          errorCount++;
        }
        setBulkProgress({ current: i + 1, total: selectedGuests.length });
      }

      toast({
        title: "Bulk delete completed",
        description: `${successCount} deleted${
          errorCount > 0 ? `, ${errorCount} failed` : ""
        }`,
        status: errorCount === 0 ? "success" : "warning",
        duration: 5000,
        isClosable: true,
      });

      clearSelection();
      setBulkProgress({ current: 0, total: 0 });
    } catch (error) {
      toast({
        title: "Error deleting guests",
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

  // Bulk update RSVP status
  const bulkUpdateRSVP = async (status, updateRSVP) => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to update RSVP",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsBulkCreating(true);
    setBulkProgress({ current: 0, total: selectedGuests.length });

    let successCount = 0;
    let errorCount = 0;

    try {
      for (let i = 0; i < selectedGuests.length; i++) {
        const guestId = selectedGuests[i];
        try {
          await updateRSVP(guestId, status);
          successCount++;
        } catch (error) {
          console.error(`Error updating RSVP for guest ${guestId}:`, error);
          errorCount++;
        }
        setBulkProgress({ current: i + 1, total: selectedGuests.length });
      }

      toast({
        title: "Bulk RSVP update completed",
        description: `${successCount} updated to ${status}${
          errorCount > 0 ? `, ${errorCount} failed` : ""
        }`,
        status: errorCount === 0 ? "success" : "warning",
        duration: 5000,
        isClosable: true,
      });

      clearSelection();
      setBulkProgress({ current: 0, total: 0 });
    } catch (error) {
      toast({
        title: "Error updating RSVP",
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

  // Bulk export to CSV
  const bulkExportCSV = () => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to export",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      const selectedGuestsData = getSelectedGuestsData();

      // Create CSV headers
      const headers = [
        "Name",
        "Email",
        "Phone",
        "RSVP Status",
        "Plus One",
        "Plus One Name",
        "Notes",
      ];

      // Create CSV rows
      const rows = selectedGuestsData.map((guest) => [
        guest.name || "",
        guest.email || "",
        guest.phone || "",
        guest.rsvpStatus || "pending",
        guest.plusOne ? "Yes" : "No",
        guest.plusOneDetails?.name || "",
        guest.notes || "",
      ]);

      // Combine headers and rows
      let csvContent = headers.join(",") + "\n";
      rows.forEach((row) => {
        const escapedRow = row.map((cell) => {
          const cellStr = String(cell);
          return cellStr.includes(",") ? `"${cellStr.replace(/"/g, '""')}"` : cellStr;
        });
        csvContent += escapedRow.join(",") + "\n";
      });

      // Download CSV
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `selected_guests_${new Date().toISOString().split("T")[0]}.csv`
      );
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "Export successful",
        description: `${selectedGuests.length} guests exported to CSV`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: error.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  // Bulk email
  const bulkEmail = () => {
    if (!selectedGuests.length) {
      toast({
        title: "No guests selected",
        description: "Please select guests to email",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    try {
      const selectedGuestsData = getSelectedGuestsData();
      const emails = selectedGuestsData
        .filter((guest) => guest.email)
        .map((guest) => guest.email);

      if (emails.length === 0) {
        toast({
          title: "No email addresses",
          description: "Selected guests don't have email addresses",
          status: "warning",
          duration: 3000,
          isClosable: true,
        });
        return;
      }

      // Create mailto link with BCC (to hide recipients from each other)
      const subject = encodeURIComponent(`Event Invitation - ${eventName}`);
      const mailtoLink = `mailto:?bcc=${emails.join(",")}&subject=${subject}`;

      window.location.href = mailtoLink;

      toast({
        title: "Email client opened",
        description: `${emails.length} recipients added to BCC`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error opening email client",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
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
    bulkDeleteGuests,
    bulkUpdateRSVP,
    bulkExportCSV,
    bulkEmail,
  };
}
