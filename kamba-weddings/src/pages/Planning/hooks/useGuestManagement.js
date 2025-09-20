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
} from "../../../firebase/firestore";

export function useGuestManagement() {
  const [guests, setGuests] = useState([]);
  const [invitations, setInvitations] = useState([]);
  const [loading, setLoading] = useState(true);
  const toast = useToast();
  const { currentWedding } = useWedding();

  // Load data when wedding changes
  useEffect(() => {
    if (!currentWedding) {
      setGuests([]);
      setInvitations([]);
      setLoading(false);
      return;
    }

    const loadData = async () => {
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

    loadData();
  }, [currentWedding, toast]);

  // Add guest
  const addGuestToFirestore = async (guestData) => {
    if (!guestData.name.trim() || !currentWedding) return;
    try {
      const guestId = await addGuest(currentWedding.id, guestData);
      setGuests([...guests, { ...guestData, id: guestId }]);
      toast({
        title: "Guest added!",
        description: guestData.name,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      return guestId;
    } catch (error) {
      toast({
        title: "Error adding guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  // Update guest
  const updateGuestInFirestore = async (guestId, guestData) => {
    if (!currentWedding) return;
    try {
      await updateGuest(currentWedding.id, guestId, guestData);
      setGuests(
        guests.map((g) =>
          g.id === guestId ? { ...guestData, id: guestId } : g
        )
      );
      toast({
        title: "Guest updated!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: "Error updating guest",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      throw error;
    }
  };

  // Delete guest
  const deleteGuestFromFirestore = async (guestId) => {
    if (!currentWedding) return;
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

  // Update RSVP
  const updateRSVP = async (guestId, status) => {
    if (!currentWedding) return;
    const guest = guests.find((g) => g.id === guestId);
    if (!guest) return;
    try {
      const updates = {
        ...guest,
        rsvpStatus: status,
        rsvpDate: new Date().toISOString().split("T")[0],
      };
      await updateGuest(currentWedding.id, guestId, updates);
      setGuests(guests.map((g) => (g.id === guestId ? updates : g)));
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
  const createGuestInvitation = async (guestId) => {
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

      toast({
        title: "Invitation created!",
        description: "Invitation is ready to be sent",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
      return invitationId;
    } catch (error) {
      toast({
        title: "Error creating invitation",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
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