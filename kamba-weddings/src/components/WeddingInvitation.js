import { Box, Text, Card, CardBody, useColorModeValue } from "@chakra-ui/react";
import { useLayoutEffect, useRef, useState } from "react";
import ClassicDesign from "./invitations/ClassicDesign";
import EditorialMonogramDesign from "./invitations/EditorialMonogramDesign";
import GoldFrameDesign from "./invitations/GoldFrameDesign";
import GildedBotanicalDesign from "./invitations/GildedBotanicalDesign";
import ModernDesign from "./invitations/ModernDesign";
import SideBotanicalDesign from "./invitations/SideBotanicalDesign";
import WreathMonogramDesign from "./invitations/WreathMonogramDesign";
import {
  getEventDate,
  getEventDisplayName,
  getEventHostName,
  getEventTime,
  getEventTypeConfig,
  getEventTypeLabel,
  normalizeEventType,
} from "../data/eventTypes";

const WeddingInvitation = ({
  wedding,
  showRSVP = true,
  design = "classic",
  isPreview = false,
}) => {
  const bgColor = useColorModeValue("#f8f6f3", "gray.800");
  const textSecondary = useColorModeValue("#4a5568", "gray.300");
  const borderColor = useColorModeValue("gray.200", "gray.600");
  const contentRef = useRef(null);
  const [scale, setScale] = useState(1);
  const frame = isPreview
    ? { width: 280, height: 392 }
    : { width: 400, height: 560 };

  useLayoutEffect(() => {
    if (!wedding) return;

    const node = contentRef.current;
    if (!node) return;

    const measure = () => {
      const width = node.offsetWidth;
      const height = node.offsetHeight;
      if (!width || !height) return;

      const nextScale = Math.min(frame.width / width, frame.height / height, 1);
      setScale(nextScale);
    };

    const rafId = requestAnimationFrame(measure);
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", measure);
    };
  }, [design, wedding, showRSVP, isPreview, frame.height, frame.width]);

  if (!wedding) {
    return (
      <Card
        maxW="500px"
        mx="auto"
        shadow="2xl"
        bg={bgColor}
        rounded="2xl"
        border="2px solid"
        borderColor={borderColor}
      >
        <CardBody p={8} textAlign="center">
          <Text color={textSecondary} fontSize="lg">
            Set up your event details to see your invitation preview
          </Text>
        </CardBody>
      </Card>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return {
      month: date.toLocaleDateString("en-US", { month: "long" }).toUpperCase(),
      day: date.getDate(),
      year: date.getFullYear(),
      dayOfWeek: date
        .toLocaleDateString("en-US", { weekday: "long" })
        .toUpperCase(),
      time: date
        .toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })
        .toUpperCase(),
    };
  };

  const formatTime = (timeString) => {
    if (!timeString) return "14:30 PM";
    const [hours, minutes] = timeString.split(":");
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? "PM" : "AM";
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const eventDate = getEventDate(wedding);
  const eventTime = getEventTime(wedding);
  const eventType = normalizeEventType(wedding.eventType);
  const eventTypeLabel = getEventTypeLabel(eventType);
  const eventConfig = getEventTypeConfig(eventType);
  const eventDisplayName = getEventDisplayName(wedding);
  const eventHostName = getEventHostName(wedding);
  const isWedding = eventType === "wedding";
  const dateInfo = formatDate(eventDate);
  const weddingTime = eventTime
    ? formatTime(eventTime)
    : dateInfo?.time || "AT 14:30 PM";

  // Extract first names from couple string
  const extractNames = (coupleString) => {
    if (!coupleString) return { firstName: "Event", secondName: "Details" };

    const cleanString = coupleString.trim();

    // Handle different formats with & or "and" separators
    // This handles: "John & Jane", "Danielle Dale and Valerie Mwamba", "Alice Johnson & Bob Smith"
    const separatorRegex = /\s*(&|and)\s*/i;
    const parts = cleanString.split(separatorRegex);

    if (parts.length >= 3) {
      // parts[0] = first person, parts[1] = separator, parts[2] = second person
      const firstPersonName = parts[0].trim();
      const secondPersonName = parts[2].trim();

      // Extract first name from each person's full name
      const firstName = firstPersonName.split(/\s+/)[0];
      const secondName = secondPersonName.split(/\s+/)[0];

      return { firstName, secondName };
    }

    // If no separator found, try to split by spaces and make educated guess
    const names = cleanString.split(/\s+/).filter((name) => name.length > 0);

    // If we have exactly 2 names, assume they're both first names
    // This handles: "John Jane"
    if (names.length === 2) {
      return {
        firstName: names[0],
        secondName: names[1],
      };
    }

    // If we have 3 names, could be "First Middle Last" or "First Last1 Last2"
    // We'll assume it's "First Middle Last" and use First for both (common case)
    if (names.length === 3) {
      return {
        firstName: names[0],
        secondName: names[2], // Use the last name as the second person
      };
    }

    // If we have 4+ names, likely "FirstName1 LastName1 FirstName2 LastName2"
    // Split in the middle
    if (names.length >= 4) {
      const midpoint = Math.floor(names.length / 2);
      return {
        firstName: names[0], // First name of first person
        secondName: names[midpoint], // First name of second person
      };
    }

    // If only one name provided, use it as first name and add placeholder
    if (names.length === 1) {
      return {
        firstName: names[0],
        secondName: "Partner",
      };
    }

    // Final fallback
    return { firstName: "Event", secondName: "Details" };
  };

  const splitEventTitle = (title) => {
    const cleanTitle = title || `${eventTypeLabel} Event`;
    const words = cleanTitle.split(/\s+/).filter(Boolean);

    if (words.length <= 2) {
      return { firstName: cleanTitle, secondName: eventTypeLabel };
    }

    const midpoint = Math.ceil(words.length / 2);
    return {
      firstName: words.slice(0, midpoint).join(" "),
      secondName: words.slice(midpoint).join(" "),
    };
  };

  const { firstName, secondName } = isWedding
    ? extractNames(eventHostName || eventDisplayName)
    : splitEventTitle(eventDisplayName);

  const invitationCopy = {
    isWedding,
    eventTypeLabel,
    eventName: eventDisplayName,
    hostLabel: eventConfig.hostLabel,
    nameConnector: isWedding ? "&" : "",
    andConnector: isWedding ? "and" : "",
    titleLine: isWedding ? "The Wedding Ceremony Of" : `${eventTypeLabel} Invitation`,
    inviteLine1: isWedding ? "Together with their families invite you" : "You are warmly invited",
    inviteLine2: isWedding
      ? "to their wedding ceremony."
      : `to ${eventDisplayName}.`,
    sideTitle: isWedding ? "to the wedding of" : `to ${eventTypeLabel.toLowerCase()}`,
    formalSubline: isWedding
      ? "At The Marriage Of Their Daughter"
      : `At This ${eventTypeLabel}`,
    celebrationLine: isWedding
      ? "the engagement of our dear children"
      : `the ${eventTypeLabel.toLowerCase()}`,
    followLine: isWedding ? "reception to follow" : "program to follow",
  };

  // Common props for all designs
  const commonProps = {
    wedding,
    showRSVP,
    firstName,
    secondName,
    dateInfo,
    weddingTime,
    invitationCopy,
  };

  // Render the selected design
  const renderDesign = () => {
    switch (design) {
      case "modern":
        return <ModernDesign {...commonProps} />;
      case "editorial-monogram":
        return <EditorialMonogramDesign {...commonProps} />;
      case "gold-frame":
        return <GoldFrameDesign {...commonProps} />;
      case "gilded-botanical":
        return <GildedBotanicalDesign {...commonProps} />;
      case "side-botanical":
        return <SideBotanicalDesign {...commonProps} />;
      case "wreath-monogram":
        return <WreathMonogramDesign {...commonProps} />;
      default:
        return <ClassicDesign {...commonProps} />;
    }
  };

  return (
    <Box w={`${frame.width}px`} maxW="100%" mx="auto">
      <Box h={`${frame.height}px`} position="relative" overflow="hidden">
        <Box
          position="absolute"
          left="50%"
          top="50%"
          transform={`translate(-50%, -50%) scale(${scale})`}
          transformOrigin="center center"
        >
          <Box ref={contentRef}>{renderDesign()}</Box>
        </Box>
      </Box>
    </Box>
  );
};

export default WeddingInvitation;
