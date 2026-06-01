import { useToast } from "@chakra-ui/react";
import { useWedding } from "../../../contexts/WeddingContext";
import {
  getEventDisplayName,
  getEventHostName,
  getEventTypeLabel,
} from "../../../data/eventTypes";

export function useInvitationSender(markInvitationSent) {
  const toast = useToast();
  const { currentWedding } = useWedding();
  const eventName = getEventDisplayName(currentWedding);
  const eventTypeLabel = getEventTypeLabel(currentWedding?.eventType);
  const hostName = getEventHostName(currentWedding) || "The Hosts";

  // Send invitation via WhatsApp
  const sendViaWhatsApp = async (invitationId, guest) => {
    if (!guest || !guest.phone) {
      toast({
        title: "No phone number",
        description: "Please add a phone number for this guest first.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Clean and format phone number - remove all non-digits, then ensure country code
    let cleanPhone = guest.phone.replace(/\D/g, "");

    // If phone doesn't start with country code, assume it's a local number
    // You may need to adjust this based on your target country
    if (cleanPhone.length === 10 && !cleanPhone.startsWith("26")) {
      cleanPhone = "26" + cleanPhone; // Add Zambia country code
    }

    // If still no country code detected, prompt user
    if (cleanPhone.length < 10) {
      toast({
        title: "Invalid phone number",
        description: "Please enter a valid phone number with country code.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    const message = `You're invited to ${eventName}!

Dear ${guest.name},

We would be honored to have you join us for this ${eventTypeLabel.toLowerCase()}.

View your invitation: ${invitationUrl}

Please RSVP when you get a chance.

Regards,
${hostName}`;

    // Use mobile WhatsApp URL
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");

    await markInvitationSent(invitationId, "whatsapp");
  };

  // Send invitation via Email
  const sendViaEmail = async (invitationId, guest) => {
    if (!guest || !guest.email) {
      toast({
        title: "No email address",
        description: "Please add an email address for this guest first.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guest.email)) {
      toast({
        title: "Invalid email address",
        description: "Please enter a valid email address for this guest.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const invitationUrl = `${window.location.origin}/invitation/${invitationId}`;
    const subject = `You're invited to ${eventName}`;

    // Create a cleaner email body without emojis for better compatibility
    const body = `Dear ${guest.name},

${hostName} would be honored to have you join us for this ${eventTypeLabel.toLowerCase()}.

Please view your personalized event invitation at:
${invitationUrl}

Kindly RSVP at your earliest convenience.

Regards,
${hostName}

---
This is a personalized event invitation. Please do not share this link as it is specifically for ${
      guest.name
    }.`;

    try {
      // Create mailto link
      const emailUrl = `mailto:${guest.email}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      // Try to open email client
      const mailWindow = window.open(emailUrl, "_blank");

      // Check if the window opened successfully
      if (mailWindow === null || typeof mailWindow === "undefined") {
        // If popup blocked, try location.href as fallback
        window.location.href = emailUrl;
      }

      await markInvitationSent(invitationId, "email");

      toast({
        title: "Email client opened",
        description: "Please send the email from your email client",
        status: "info",
        duration: 4000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error opening email client:", error);

      // Fallback: Copy email content to clipboard
      const emailContent = `To: ${guest.email}
Subject: ${subject}

${body}`;

      try {
        await navigator.clipboard.writeText(emailContent);
        toast({
          title: "Email copied to clipboard",
          description:
            "Email content has been copied. Paste it into your email client.",
          status: "success",
          duration: 5000,
          isClosable: true,
        });
      } catch (clipboardError) {
        toast({
          title: "Unable to open email client",
          description:
            "Please manually send an email with the invitation link.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    }
  };

  return {
    sendViaWhatsApp,
    sendViaEmail,
  };
}
