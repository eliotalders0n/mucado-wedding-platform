import {
  Box,
  Text,
  VStack,
  HStack,
  Button,
  Card,
  CardBody,
  Divider,
  useColorModeValue,
  Link,
  Badge,
  Tooltip,
  useClipboard,
  useToast,
} from "@chakra-ui/react";
import { CopyIcon, ExternalLinkIcon } from "@chakra-ui/icons";
import { useState } from "react";

const WeddingInvitation = ({
  wedding,
  showPortalLink = true,
  showRSVP = true,
  showShareLink = false,
  isPreview = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const toast = useToast();

  const bgColor = useColorModeValue("#f8f6f3", "gray.800");
  const textPrimary = useColorModeValue("#2d3748", "white");
  const textSecondary = useColorModeValue("#4a5568", "gray.300");
  const accentGreen = useColorModeValue("#38a169", "#68d391");
  const accentGold = useColorModeValue("#d4af37", "#f7dd43");
  const borderColor = useColorModeValue("gray.200", "gray.600");

  const portalUrl = wedding?.id
    ? `${window.location.origin}/portal/${wedding.id}`
    : "";
  const invitationUrl = wedding?.id
    ? `${window.location.origin}/invitation/${wedding.id}`
    : "";

  const { hasCopied: portalCopied, onCopy: copyPortalUrl } =
    useClipboard(portalUrl);
  const { hasCopied: invitationCopied, onCopy: copyInvitationUrl } =
    useClipboard(invitationUrl);

  const handleCopyPortalLink = () => {
    copyPortalUrl();
    toast({
      title: "Portal link copied!",
      description: "Share this link with your guests",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  const handleCopyInvitationLink = () => {
    copyInvitationUrl();
    toast({
      title: "Invitation link copied!",
      description: "Share this beautiful invitation with anyone",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  const handleShareInvitation = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${wedding?.couple || "Wedding"} Invitation`,
          text: `You're invited to ${wedding?.couple || "our"} wedding!`,
          url: invitationUrl,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          handleCopyInvitationLink();
        }
      }
    } else {
      handleCopyInvitationLink();
    }
  };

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
            Set up your wedding details to see your invitation preview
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

  const dateInfo = formatDate(wedding.date);
  const weddingTime = wedding.time
    ? formatTime(wedding.time)
    : dateInfo?.time || "AT 14:30 PM";

  // Extract first names from couple string
  const extractNames = (coupleString) => {
    if (!coupleString) return { firstName: "Bride", secondName: "Groom" };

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
    return { firstName: "Bride", secondName: "Groom" };
  };

  const { firstName, secondName } = extractNames(wedding.couple);

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg={bgColor}
      rounded="2xl"
      border="2px solid"
      borderColor={borderColor}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-4px)" : "translateY(0)"}
      transition="all 0.3s ease"
      _hover={{ shadow: "2xl" }}
    >
      {/* Decorative watercolor elements */}
      <Box position="absolute" top="20px" left="20px" opacity={0.6}>
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path
            d="M10,40 Q20,20 30,40 T50,40 Q60,30 70,40"
            stroke={accentGreen}
            strokeWidth="2"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M15,45 Q25,35 35,45 T55,45"
            stroke={accentGreen}
            strokeWidth="1.5"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </Box>

      <Box position="absolute" top="20px" right="20px" opacity={0.6}>
        <svg width="60" height="80" viewBox="0 0 60 80">
          <circle cx="30" cy="25" r="15" fill={accentGold} opacity="0.3" />
          <circle cx="35" cy="30" r="8" fill={accentGold} opacity="0.4" />
          <path
            d="M20,50 Q30,40 40,50 T60,50"
            stroke={accentGreen}
            strokeWidth="2"
            fill="none"
            opacity="0.7"
          />
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" left="20px" opacity={0.5}>
        <svg width="70" height="70" viewBox="0 0 70 70">
          <circle cx="25" cy="45" r="20" fill={accentGold} opacity="0.2" />
          <path
            d="M10,55 Q20,45 30,55 T50,55"
            stroke={accentGreen}
            strokeWidth="2"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" right="20px" opacity={0.5}>
        <svg width="60" height="50" viewBox="0 0 60 50">
          <path
            d="M10,30 Q20,15 30,30 T50,30"
            stroke={accentGreen}
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M15,35 Q25,25 35,35 T55,35"
            stroke={accentGreen}
            strokeWidth="1"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </Box>

      <CardBody p={{ base: 6, md: 8 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 4, md: 6 }} textAlign="center">
          {/* Couple Names */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "3xl", md: "4xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              style={{ fontStyle: "italic" }}
              textShadow="0 1px 3px rgba(0,0,0,0.1)"
            >
              {firstName}
            </Text>
            <Text
              fontSize={{ base: "2xl", md: "3xl" }}
              color={accentGreen}
              fontWeight="500"
              fontFamily="serif"
            >
              &
            </Text>
            <Text
              fontSize={{ base: "3xl", md: "4xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              style={{ fontStyle: "italic" }}
              textShadow="0 1px 3px rgba(0,0,0,0.1)"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Invitation Text */}
          <VStack spacing={1}>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              lineHeight="1.6"
            >
              Together with their families invite you
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              lineHeight="1.6"
            >
              to their wedding ceremony.
            </Text>
          </VStack>

          <Divider borderColor={accentGreen} opacity={0.3} />

          {/* Date and Time */}
          {dateInfo && (
            <VStack spacing={4}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textSecondary}
                fontWeight="500"
                letterSpacing="2px"
              >
                {dateInfo.month}
              </Text>

              <HStack spacing={8} align="center">
                <VStack spacing={0}>
                  <Text
                    fontSize={{ base: "sm", md: "md" }}
                    color={textSecondary}
                    fontWeight="500"
                    letterSpacing="1px"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                </VStack>

                <Box
                  bg={accentGreen}
                  color="white"
                  px={4}
                  py={3}
                  rounded="md"
                  border="2px solid"
                  borderColor={accentGold}
                >
                  <Text
                    fontSize={{ base: "3xl", md: "4xl" }}
                    fontWeight="bold"
                    lineHeight="1"
                  >
                    {dateInfo.day}
                  </Text>
                </Box>

                <VStack spacing={0}>
                  <Text
                    fontSize={{ base: "sm", md: "md" }}
                    color={textSecondary}
                    fontWeight="500"
                    letterSpacing="1px"
                  >
                    {weddingTime}
                  </Text>
                </VStack>
              </HStack>

              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textSecondary}
                fontWeight="500"
                letterSpacing="2px"
              >
                {dateInfo.year}
              </Text>
            </VStack>
          )}

          {/* Venue */}
          {wedding.venue && (
            <VStack spacing={2}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textPrimary}
                fontWeight="600"
                letterSpacing="1px"
              >
                {wedding.venue}
              </Text>
              {wedding.address && (
                <Text
                  fontSize={{ base: "sm", md: "md" }}
                  color={textSecondary}
                  textAlign="center"
                  maxW="300px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          <Divider borderColor={accentGreen} opacity={0.3} />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={3}>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                fontFamily="serif"
                color={textPrimary}
                fontWeight="400"
                style={{ fontStyle: "italic" }}
                letterSpacing="2px"
              >
                RSVP
              </Text>

              {wedding.rsvpDate && (
                <Text fontSize="sm" color={textSecondary}>
                  Please respond by{" "}
                  {new Date(wedding.rsvpDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </Text>
              )}

              {wedding.rsvpContact && (
                <VStack spacing={1}>
                  {wedding.rsvpContact.split(",").map((contact, index) => (
                    <Text
                      key={index}
                      fontSize="sm"
                      color={textSecondary}
                      fontWeight="500"
                    >
                      {contact.trim()}
                    </Text>
                  ))}
                </VStack>
              )}
            </VStack>
          )}

          {/* Portal Link
          {showPortalLink && portalUrl && !isPreview && (
            <VStack spacing={3}>
              <Badge colorScheme="brand" fontSize="xs" px={3} py={1} rounded="full">
                DIGITAL WEDDING PORTAL
              </Badge>

              <HStack spacing={3}>
                <Tooltip label="Copy portal link" hasArrow>
                  <Button
                    size="sm"
                    variant="outline"
                    colorScheme="brand"
                    leftIcon={<CopyIcon />}
                    onClick={handleCopyPortalLink}
                  >
                    {portalCopied ? "Copied!" : "Copy Link"}
                  </Button>
                </Tooltip>

                <Button
                  as={Link}
                  href={portalUrl}
                  target="_blank"
                  size="sm"
                  colorScheme="gold"
                  rightIcon={<ExternalLinkIcon />}
                  _hover={{ textDecoration: "none" }}
                >
                  View Portal
                </Button>
              </HStack>

              <Text fontSize="xs" color={textSecondary} textAlign="center" maxW="350px">
                Share photos, view timeline updates, and celebrate together through our interactive wedding portal
              </Text>
            </VStack>
          )} */}

          {/* Share Invitation Link
          {showShareLink && invitationUrl && (
            <VStack spacing={3}>
              <Badge colorScheme="gold" fontSize="xs" px={3} py={1} rounded="full">
                SHARE THIS INVITATION
              </Badge>

              <HStack spacing={3}>
                <Tooltip label="Share invitation" hasArrow>
                  <Button
                    size="sm"
                    colorScheme="elegant"
                    leftIcon={<ExternalLinkIcon />}
                    onClick={handleShareInvitation}
                  >
                    Share
                  </Button>
                </Tooltip>

                <Tooltip label="Copy invitation link" hasArrow>
                  <Button
                    size="sm"
                    variant="outline"
                    colorScheme="elegant"
                    leftIcon={<CopyIcon />}
                    onClick={handleCopyInvitationLink}
                  >
                    {invitationCopied ? "Copied!" : "Copy"}
                  </Button>
                </Tooltip>
              </HStack>

              <Text fontSize="xs" color={textSecondary} textAlign="center" maxW="350px">
                Share this beautiful invitation with friends and family
              </Text>
            </VStack>
          )} */}
        </VStack>
      </CardBody>

      {/* Subtle gradient overlay */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        background="linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(56,161,105,0.05) 50%, rgba(212,175,55,0.05) 100%)"
        pointerEvents="none"
        borderRadius="2xl"
      />
    </Card>
  );
};

export default WeddingInvitation;
