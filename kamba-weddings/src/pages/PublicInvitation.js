import {
  Box,
  Container,
  VStack,
  HStack,
  Button,
  Text,
  Spinner,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  useColorModeValue,
  useToast,
  Tooltip,
  Badge,
} from "@chakra-ui/react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  getInvitationWithGuest,
  updateInvitationRSVP,
  updateInvitationStatus,
} from "../firebase/firestore";
import WeddingInvitation from "../components/WeddingInvitation";
import { CalendarIcon } from "@chakra-ui/icons";
import {
  getEventDate,
  getEventDisplayName,
  getEventTime,
  getEventTypeLabel,
} from "../data/eventTypes";

export default function PublicInvitation() {
  const { invitationId } = useParams();
  const [invitationData, setInvitationData] = useState(null);
  const [wedding, setWedding] = useState(null);
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvpLoading, setRsvpLoading] = useState(false);
  const [error, setError] = useState(null);
  const toast = useToast();

  const bgColor = useColorModeValue("gray.50", "gray.900");
  const eventName = getEventDisplayName(wedding);
  const eventTypeLabel = getEventTypeLabel(wedding?.eventType);
  const eventDate = getEventDate(wedding);
  const eventTime = getEventTime(wedding);

  useEffect(() => {
    let mounted = true;
    let timeoutId = null;

    const fetchInvitation = async () => {
      if (!invitationId) {
        if (mounted) {
          setError("No invitation ID provided");
          setLoading(false);
        }
        return;
      }

      try {
        if (mounted) {
          setLoading(true);
        }

        const data = await getInvitationWithGuest(invitationId);

        if (!mounted) return; // Component unmounted, don't update state

        if (data) {
          setInvitationData(data.invitation);
          setWedding(data.wedding);
          setGuest(data.guest);

          // Log warning if guest data is missing but continue
          if (!data.guest) {
            console.warn(`Guest data not found for invitation ${invitationId}`);
          }

          // Mark invitation as opened if not already
          if (
            mounted &&
            data.invitation.status !== "opened" &&
            data.invitation.status !== "responded"
          ) {
            // Use timeout to avoid race conditions
            timeoutId = setTimeout(async () => {
              if (mounted) {
                try {
                  await updateInvitationStatus(
                    data.wedding.id,
                    invitationId,
                    "opened"
                  );
                  if (mounted) {
                    setInvitationData((prev) => ({ ...prev, status: "opened" }));
                  }
                } catch (err) {
                  console.error("Error updating invitation status:", err);
                }
              }
            }, 100);
          }
        } else {
          if (mounted) {
            setError("Invitation not found");
          }
        }
      } catch (err) {
        console.error("Error fetching invitation:", err);
        if (mounted) {
          setError("Failed to load invitation");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchInvitation();

    // Cleanup function
    return () => {
      mounted = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [invitationId]);

  // Handle RSVP response
  const handleRSVP = async (response) => {
    if (!invitationData || !wedding || rsvpLoading) return;

    try {
      setRsvpLoading(true);

      // Update Firestore
      await updateInvitationRSVP(wedding.id, invitationId, response);

      // Update local state only after successful Firestore update
      setInvitationData((prev) => ({
        ...prev,
        rsvpResponse: response,
        status: "responded",
      }));

      toast({
        title: "RSVP Updated!",
        description: `Thank you for letting us know you will be ${
          response === "attending"
            ? "attending"
            : "unable to attend"
        }.`,
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    } catch (err) {
      console.error("Error updating RSVP:", err);
      toast({
        title: "Error updating RSVP",
        description: err.message || "Please try again later.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setRsvpLoading(false);
    }
  };

  const handleAddToCalendar = () => {
    if (!eventDate) {
      toast({
        title: "No date available",
        description: "Event date is not set for this invitation.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const startDate = new Date(eventDate);
    if (eventTime) {
      const [hours, minutes] = eventTime.split(":");
      startDate.setHours(parseInt(hours), parseInt(minutes));
    }

    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // Add 4 hours

    const formatDate = (date) => {
      return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      eventName
    )}&dates=${formatDate(startDate)}/${formatDate(
      endDate
    )}&details=${encodeURIComponent(
      `You're invited to ${eventName}.`
    )}&location=${encodeURIComponent(
      wedding.venue
        ? `${wedding.venue}${wedding.address ? `, ${wedding.address}` : ""}`
        : "Event Venue"
    )}`;

    window.open(calendarUrl, "_blank");
  };

  if (loading) {
    return (
      <Box bg={bgColor} minH="100vh" py={12}>
        <Container maxW="2xl">
          <VStack spacing={8} align="center" justify="center" minH="60vh">
            <Spinner size="xl" color="brand.500" thickness="4px" />
            <Text color="gray.600" fontSize="lg">
              Loading invitation...
            </Text>
          </VStack>
        </Container>
      </Box>
    );
  }

  if (error) {
    return (
      <Box bg={bgColor} minH="100vh" py={12}>
        <Container maxW="2xl">
          <VStack spacing={8} align="center" justify="center" minH="60vh">
            <Alert status="error" rounded="lg" maxW="md">
              <AlertIcon />
              <Box>
                <AlertTitle>Invitation Not Found!</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Box>
            </Alert>
            <Button
              as={RouterLink}
              to="/"
              colorScheme="brand"
              variant="outline"
            >
              Go to Homepage
            </Button>
          </VStack>
        </Container>
      </Box>
    );
  }

  return (
    <Box bg={bgColor} minH="100vh">
      <Container maxW="4xl" py={8}>
        <VStack spacing={8} align="stretch">
          {/* Header */}
          <VStack spacing={4} textAlign="center">
            <Badge
              colorScheme="gold"
              variant="solid"
              px={4}
              py={2}
              rounded="full"
              fontSize="sm"
            >
              {eventTypeLabel.toUpperCase()} INVITATION
            </Badge>
            {guest?.name ? (
              <VStack spacing={2}>
                <Text color="gray.800" fontSize="xl" fontWeight="600">
                  Dear {guest.name},
                </Text>
                <Text color="gray.600" fontSize="lg" maxW="2xl">
                  You are invited to {eventName}.
                </Text>
              </VStack>
            ) : (
              <Text color="gray.600" fontSize="lg" maxW="2xl">
                You have received a beautiful event invitation.
                {wedding && ` ${eventName} would be honored by your presence.`}
              </Text>
            )}
          </VStack>

          {/* Invitation Display */}
          <Box display="flex" justifyContent="center" py={8}>
            <WeddingInvitation
              wedding={wedding}
              design={wedding?.invitationDesign || "classic"}
              showPortalLink={false}
              showRSVP={true}
              showShareLink={false}
              isPreview={true}
            />
          </Box>

          {/* RSVP Section */}
          {invitationData && (
            <VStack spacing={6} align="center">
              <VStack spacing={3} textAlign="center">
                {invitationData.rsvpResponse !== "pending" ? (
                  <VStack spacing={4}>
                    <Text fontSize="2xl" fontWeight="600" color="brand.500">
                      RSVP Confirmed
                    </Text>
                    <VStack spacing={2}>
                      <Text fontSize="lg" color="gray.600">
                        Thank you for your response!
                      </Text>
                      <Text
                        fontSize="xl"
                        fontWeight="600"
                        color={
                          invitationData.rsvpResponse === "attending"
                            ? "green.600"
                            : "red.600"
                        }
                      >
                        {invitationData.rsvpResponse === "attending"
                          ? "✓ You'll be there!"
                          : "✗ Unable to attend"}
                      </Text>
                      <Text fontSize="sm" color="gray.500">
                        Your response has been recorded. Contact the host
                        directly if you need to make changes.
                      </Text>
                    </VStack>
                  </VStack>
                ) : (
                  <VStack spacing={4}>
                    <Text fontSize="2xl" fontWeight="600" color="brand.500">
                      Please Respond
                    </Text>
                    <VStack spacing={2}>
                      <Text fontSize="lg" color="gray.600">
                        Will you be able to join us for this event?
                      </Text>
                      <Text fontSize="sm" color="gray.500" textAlign="center">
                        Additional resources will be available after you accept
                        the invitation.
                      </Text>
                    </VStack>

                    <HStack spacing={4} wrap="wrap" justify="center">
                      <Button
                        colorScheme="green"
                        size="lg"
                        onClick={() => handleRSVP("attending")}
                        isLoading={rsvpLoading}
                        px={10}
                      >
                        ✓ Yes, I'll be there!
                      </Button>

                      <Button
                        colorScheme="red"
                        size="lg"
                        onClick={() => handleRSVP("declined")}
                        isLoading={rsvpLoading}
                        px={10}
                      >
                        ✗ Sorry, can't make it
                      </Button>
                    </HStack>
                  </VStack>
                )}
              </VStack>
            </VStack>
          )}

          {/* Action Buttons - Only show after accepting invitation */}
          {invitationData?.rsvpResponse === "attending" && (
            <VStack spacing={4} align="center">
              <VStack spacing={2} textAlign="center">
                <Text fontSize="sm" color="gray.600">
                  Here are some helpful resources for the event:
                </Text>
              </VStack>

              <HStack spacing={4} wrap="wrap" justify="center">
                {eventDate && (
                  <Tooltip label="Add to your calendar" hasArrow>
                    <Button
                      leftIcon={<CalendarIcon />}
                      colorScheme="gold"
                      onClick={handleAddToCalendar}
                      size="sm"
                    >
                      Add to Calendar
                    </Button>
                  </Tooltip>
                )}
              </HStack>

              {wedding?.portalEnabled && (
                <VStack spacing={2}>
                  <Text fontSize="sm" color="gray.600" textAlign="center">
                    Want to see more? Visit the interactive event portal:
                  </Text>
                  <Button
                    as={RouterLink}
                    to={`/portal/${wedding.id}`}
                    colorScheme="elegant"
                    variant="outline"
                    size="sm"
                  >
                    View Event Portal
                  </Button>
                </VStack>
              )}
            </VStack>
          )}

          {/* Footer */}
          <VStack
            spacing={2}
            pt={8}
            borderTop="1px solid"
            borderColor="gray.200"
          >
            <Text fontSize="sm" color="gray.500" textAlign="center">
              Beautiful event invitations powered by
            </Text>
            <HStack spacing={2}>
              <Text fontWeight="bold" color="brand.500">
                MUCADO
              </Text>
              <Text color="gray.400">×</Text>
              <Text fontWeight="bold" color="gold.500">
                Appfusion Studio
              </Text>
            </HStack>
          </VStack>
        </VStack>
      </Container>
    </Box>
  );
}
