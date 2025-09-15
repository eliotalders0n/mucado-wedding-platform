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
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import WeddingInvitation from "../components/WeddingInvitation";
import { CalendarIcon } from "@chakra-ui/icons";

export default function PublicInvitation() {
  const { weddingId } = useParams();
  const [wedding, setWedding] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const toast = useToast();

  const bgColor = useColorModeValue("gray.50", "gray.900");

  useEffect(() => {
    const fetchWedding = async () => {
      if (!weddingId) {
        setError("No wedding ID provided");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const weddingDoc = await getDoc(doc(db, "weddings", weddingId));

        if (weddingDoc.exists()) {
          const weddingData = { id: weddingDoc.id, ...weddingDoc.data() };
          setWedding(weddingData);
        } else {
          setError("Wedding invitation not found");
        }
      } catch (err) {
        console.error("Error fetching wedding:", err);
        setError("Failed to load wedding invitation");
      } finally {
        setLoading(false);
      }
    };

    fetchWedding();
  }, [weddingId]);

  // const handleShareInvitation = async () => {
  //   const invitationUrl = window.location.href;

  //   if (navigator.share) {
  //     try {
  //       await navigator.share({
  //         title: `${wedding?.couple || "Wedding"} Invitation`,
  //         text: `You're invited to ${wedding?.couple || "our"} wedding!`,
  //         url: invitationUrl,
  //       });

  //       toast({
  //         title: "Invitation shared!",
  //         description: "The invitation has been shared successfully.",
  //         status: "success",
  //         duration: 3000,
  //         isClosable: true,
  //       });
  //     } catch (err) {
  //       if (err.name !== "AbortError") {
  //         // Fallback to copy to clipboard
  //         handleCopyLink();
  //       }
  //     }
  //   } else {
  //     // Fallback to copy to clipboard
  //     handleCopyLink();
  //   }
  // };

  // const handleCopyLink = () => {
  //   navigator.clipboard.writeText(window.location.href);
  //   toast({
  //     title: "Link copied!",
  //     description: "Invitation link has been copied to clipboard.",
  //     status: "success",
  //     duration: 3000,
  //     isClosable: true,
  //   });
  // };

  const handleAddToCalendar = () => {
    if (!wedding?.date) {
      toast({
        title: "No date available",
        description: "Wedding date is not set for this invitation.",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    const startDate = new Date(wedding.date);
    if (wedding.time) {
      const [hours, minutes] = wedding.time.split(":");
      startDate.setHours(parseInt(hours), parseInt(minutes));
    }

    const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // Add 4 hours

    const formatDate = (date) => {
      return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    };

    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      `${wedding.couple} Wedding`
    )}&dates=${formatDate(startDate)}/${formatDate(
      endDate
    )}&details=${encodeURIComponent(
      `You're invited to ${wedding.couple}'s wedding!`
    )}&location=${encodeURIComponent(
      wedding.venue
        ? `${wedding.venue}${wedding.address ? `, ${wedding.address}` : ""}`
        : "Wedding Venue"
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
              Loading wedding invitation...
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
              WEDDING INVITATION
            </Badge>
            <Text color="gray.600" fontSize="lg" maxW="2xl">
              You have received a beautiful wedding invitation.
              {wedding?.couple &&
                ` ${wedding.couple} would love for you to join their special day!`}
            </Text>
          </VStack>

          {/* Invitation Display */}
          <Box display="flex" justifyContent="center" py={8}>
            <WeddingInvitation
              wedding={wedding}
              showPortalLink={false}
              showRSVP={true}
              showShareLink={false}
              isPreview={true}
            />
          </Box>

          {/* Action Buttons */}
          <VStack spacing={4} align="center">
            <HStack spacing={4} wrap="wrap" justify="center">
              {/* <Tooltip label="Share this invitation" hasArrow>
                <Button
                  leftIcon={<ExternalLinkIcon />}
                  colorScheme="brand"
                  onClick={handleShareInvitation}
                  size="sm"
                >
                  Share Invitation
                </Button>
              </Tooltip> */}
              {/* 
              <Tooltip label="Copy invitation link" hasArrow>
                <Button
                  leftIcon={<CopyIcon />}
                  variant="outline"
                  colorScheme="brand"
                  onClick={handleCopyLink}
                  size="sm"
                >
                  Copy Link
                </Button>
              </Tooltip> */}

              {wedding?.date && (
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
                  Want to see more? Visit the interactive wedding portal:
                </Text>
                <Button
                  as={RouterLink}
                  to={`/portal/${wedding.id}`}
                  colorScheme="elegant"
                  variant="outline"
                  size="sm"
                >
                  View Wedding Portal
                </Button>
              </VStack>
            )}
          </VStack>

          {/* Footer */}
          <VStack
            spacing={2}
            pt={8}
            borderTop="1px solid"
            borderColor="gray.200"
          >
            <Text fontSize="sm" color="gray.500" textAlign="center">
              Beautiful wedding invitations powered by
            </Text>
            <HStack spacing={2}>
              <Text fontWeight="bold" color="brand.500">
                Kamba Weddings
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
