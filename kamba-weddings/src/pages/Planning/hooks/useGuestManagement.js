import { useState, useEffect } from "react";
import { useToast } from "@chakra-ui/react";
import { useWedding } from "../../../contexts/WeddingContext";
import {
  getGuests,
  addGuest,
  updateGuest,
  deleteGuest,
  createInvitation,
  getWeddingInvitations,
  updateInvitationStatus,
  deleteInvitation,
  updateInvitationRSVP,
} from "../../../firebase/firestore";

export function useGuestManagement() {
  const [guests, setGuests] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { currentWedding } = useWedding();

  // Load data function
  const loadData = async () => {
    if (!currentWedding) {
      setGuests([]);
      setInvitations([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [firestoreGuests, weddingInvitations] = await Promise.all([
        getGuests(currentWedding.id),
        getWeddingInvitations(currentWedding.id),
      ]);
      setGuests(firestoreGuests);
      setInvitations(weddingInvitations);
    } catch (error) {
      console.error("Error loading data:", error);
      toast({
        title: "Error loading data",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  // Load data when wedding changes
  useEffect(() => {
    loadData();
  }, [currentWedding]);

  // Add guest
  const addGuestToFirestore = async (guestData, options = {}) => {
    const { showToast = true, reloadData = true } = options;

    if (!guestData.name.trim()) {
      if (showToast) {
        toast({
          title: "Name required",
          description: "Please enter a guest name",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw new Error("Guest name is required");
    }

    if (!currentWedding) {
      if (showToast) {
        toast({
          title: "No wedding selected",
          description: "Please create or select a wedding first",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw new Error("No wedding selected");
    }

    try {
      const guestId = await addGuest(currentWedding.id, guestData);

      // Reload data to get the complete guest and invitation data from Firebase
      if (reloadData) {
        await loadData();
      }

      if (showToast) {
        toast({
          title: "Guest added!",
          description: guestData.name,
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      }
      return guestId;
    } catch (error) {
      if (showToast) {
        toast({
          title: "Error adding guest",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw error;
    }
  };

  // Update guest
  const updateGuestInFirestore = async (guestId, guestData, options = {}) => {
    const { showToast = true, reloadData = false } = options;

    if (!currentWedding) {
      if (showToast) {
        toast({
          title: "No wedding selected",
          description: "Please create or select a wedding first",
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw new Error("No wedding selected");
    }
    try {
      await updateGuest(currentWedding.id, guestId, guestData);

      if (reloadData) {
        await loadData();
      } else {
        setGuests(
          guests.map((g) =>
            g.id === guestId ? { ...guestData, id: guestId } : g
          )
        );
      }

      if (showToast) {
        toast({
          title: "Guest updated!",
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      }
    } catch (error) {
      if (showToast) {
        toast({
          title: "Error updating guest",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw error;
    }
  };

  // Delete guest
  const deleteGuestFromFirestore = async (guestId) => {
    if (!currentWedding) {
      toast({
        title: "No wedding selected",
        description: "Please create or select a wedding first",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw new Error("No wedding selected");
    }
    try {
      await deleteGuest(currentWedding.id, guestId);
      setGuests(guests.filter((guest) => guest.id !== guestId));
      toast({
        title: "Guest removed",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error deleting guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  // Update RSVP - syncs both guest and invitation
  const updateRSVP = async (guestId, status) => {
    if (!currentWedding) {
      toast({
        title: "No wedding selected",
        description: "Please create or select a wedding first",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw new Error("No wedding selected");
    }
    const guest = guests.find((g) => g.id === guestId);
    if (!guest) {
      toast({
        title: "Guest not found",
        description: "Unable to find guest to update",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw new Error("Guest not found");
    }
    try {
      // Find the guest's invitation
      const invitation = invitations.find((inv) => inv.guestId === guestId);

      // If invitation exists, use updateInvitationRSVP which syncs both
      if (invitation) {
        await updateInvitationRSVP(currentWedding.id, invitation.id, status);

        // Reload data to get updated guest and invitation
        await loadData();
      } else {
        // No invitation exists, just update guest
        const updates = {
          ...guest,
          rsvpStatus: status,
          rsvpDate: new Date().toISOString().split("T")[0],
        };
        await updateGuest(currentWedding.id, guestId, updates);
        setGuests(guests.map((g) => (g.id === guestId ? updates : g)));
      }

      toast({
        title: `RSVP updated for ${guest.name}`,
        description: `Status: ${status}`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error updating RSVP",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  // Get invitation for a guest
  const getGuestInvitation = (guestId) => {
    return invitations.find((inv) => inv.guestId === guestId);
  };

  // Create invitation for guest
  const createGuestInvitation = async (guestId, showToast = true) => {
    if (!currentWedding) return;
    try {
      const invitationId = await createInvitation(currentWedding.id, guestId);
      const newInvitation = {
        id: invitationId,
        guestId,
        status: "pending",
        rsvpResponse: "pending",
        invitationCode: Math.random()
          .toString(36)
          .substring(2, 10)
          .toUpperCase(),
      };
      setInvitations([...invitations, newInvitation]);

      // Update guest's invitation status
      const updatedGuests = guests.map((g) =>
        g.id === guestId
          ? { ...g, invitationId, invitationStatus: "pending" }
          : g
      );
      setGuests(updatedGuests);

      if (showToast) {
        toast({
          title: "Invitation created!",
          description: "Invitation is ready to be sent",
          status: "success",
          duration: 2000,
          isClosable: true,
        });
      }
      return invitationId;
    } catch (error) {
      if (showToast) {
        toast({
          title: "Error creating invitation",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
      throw error;
    }
  };

  // Mark invitation as sent
  const markInvitationSent = async (invitationId, method) => {
    if (!currentWedding) return;
    try {
      await updateInvitationStatus(currentWedding.id, invitationId, "sent", {
        sentVia: method,
      });

      const updatedInvitations = invitations.map((inv) =>
        inv.id === invitationId
          ? { ...inv, status: "sent", sentVia: method }
          : inv
      );
      setInvitations(updatedInvitations);

      const invitation = invitations.find((inv) => inv.id === invitationId);
      if (invitation) {
        const updatedGuests = guests.map((g) =>
          g.id === invitation.guestId ? { ...g, invitationStatus: "sent" } : g
        );
        setGuests(updatedGuests);
      }

      toast({
        title: "Invitation sent!",
        description: `Invitation sent via ${
          method === "whatsapp" ? "WhatsApp" : "Email"
        }`,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error marking invitation as sent",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  // Copy invitation link
  const copyInvitationLink = (invitationId) => {
    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    navigator.clipboard.writeText(invitationUrl);
    toast({
      title: "Invitation link copied!",
      description: "Share this link with your guest",
      status: "success",
      duration: 2000,
      isClosable: true,
    });
  };

  // Delete invitation
  const removeInvitation = async (invitationId) => {
    if (!currentWedding) return;
    try {
      await deleteInvitation(currentWedding.id, invitationId);

      const invitation = invitations.find((inv) => inv.id === invitationId);
      setInvitations(invitations.filter((inv) => inv.id !== invitationId));

      if (invitation) {
        const updatedGuests = guests.map((g) =>
          g.id === invitation.guestId
            ? { ...g, invitationId: null, invitationStatus: "pending" }
            : g
        );
        setGuests(updatedGuests);
      }

      toast({
        title: "Invitation removed",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error removing invitation",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  return {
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
  };
}