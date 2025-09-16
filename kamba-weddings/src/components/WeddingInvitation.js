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
  design = "classic",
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

  // Classic Design (original)
  const ClassicDesign = () => (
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

  // Modern Minimalist Design
  const ModernDesign = () => (
    <Card
      maxW="500px"
      mx="auto"
      shadow="xl"
      bg="white"
      rounded="none"
      border="none"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Modern geometric accent */}
      <Box position="absolute" top="0" left="0" right="0" h="4px" bg={accentGold} />

      <CardBody p={{ base: 8, md: 10 }} position="relative">
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Couple Names */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={textPrimary}
              fontWeight="100"
              letterSpacing="4px"
              textTransform="uppercase"
            >
              {firstName}
            </Text>
            <Box w="40px" h="1px" bg={accentGreen} />
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={textPrimary}
              fontWeight="100"
              letterSpacing="4px"
              textTransform="uppercase"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Simple invitation text */}
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={textSecondary}
            fontWeight="300"
            letterSpacing="2px"
            lineHeight="1.8"
          >
            REQUEST THE PLEASURE OF YOUR COMPANY
          </Text>

          {/* Date in modern format */}
          {dateInfo && (
            <VStack spacing={2}>
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={accentGreen}
                fontWeight="200"
                letterSpacing="3px"
              >
                {dateInfo.day}.{String(new Date(wedding.date).getMonth() + 1).padStart(2, '0')}.{dateInfo.year}
              </Text>
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color={textSecondary}
                fontWeight="300"
                letterSpacing="2px"
              >
                {weddingTime}
              </Text>
            </VStack>
          )}

          {/* Venue in clean layout */}
          {wedding.venue && (
            <VStack spacing={2}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="2px"
                textTransform="uppercase"
              >
                {wedding.venue}
              </Text>
              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontWeight="300"
                  textAlign="center"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={3} pt={4}>
              <Box w="60px" h="1px" bg={accentGold} />
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="3px"
                textTransform="uppercase"
              >
                RSVP
              </Text>

              {wedding.rsvpDate && (
                <Text fontSize="sm" color={textSecondary} fontWeight="300">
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
                      fontWeight="300"
                    >
                      {contact.trim()}
                    </Text>
                  ))}
                </VStack>
              )}
            </VStack>
          )}
        </VStack>
      </CardBody>
    </Card>
  );

  // Elegant Traditional Design
  const ElegantDesign = () => (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #fdfbf7 0%, #f8f6f3 100%)"
      rounded="lg"
      border="3px solid"
      borderColor={accentGold}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-2px)" : "translateY(0)"}
      transition="all 0.3s ease"
    >
      {/* Ornate border design */}
      <Box position="absolute" top="10px" left="10px" right="10px" bottom="10px"
           border="1px solid" borderColor={accentGold} rounded="md" opacity={0.3} />

      {/* Corner decorative elements */}
      <Box position="absolute" top="20px" left="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" top="20px" right="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" bottom="20px" left="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" bottom="20px" right="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 5, md: 7 }} textAlign="center">
          {/* Ornate header */}
          <VStack spacing={3}>
            <svg width="100" height="20" viewBox="0 0 100 20">
              <path d="M10,10 Q25,5 40,10 T70,10 Q85,5 90,10"
                    stroke={accentGold} strokeWidth="2" fill="none"/>
              <path d="M15,15 Q30,10 45,15 T75,15"
                    stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
            </svg>

            <Text
              fontSize={{ base: "sm", md: "md" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="2px"
            >
              Together with their families
            </Text>
          </VStack>

          {/* Couple Names with elegant styling */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
              <Box position="absolute" bottom="-5px" left="50%" transform="translateX(-50%)"
                   w="80%" h="1px" bg={accentGold} opacity={0.5} />
            </Text>

            <Box py={2}>
              <svg width="60" height="30" viewBox="0 0 60 30">
                <text x="30" y="20" textAnchor="middle" fontSize="24"
                      fill={accentGold} fontFamily="serif" fontStyle="italic">&amp;</text>
                <path d="M5,15 Q15,10 25,15 T45,15 Q55,10 55,15"
                      stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
              <Box position="absolute" bottom="-5px" left="50%" transform="translateX(-50%)"
                   w="80%" h="1px" bg={accentGold} opacity={0.5} />
            </Text>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              lineHeight="1.6"
            >
              Request the honor of your presence
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              lineHeight="1.6"
            >
              at their wedding celebration
            </Text>
          </VStack>

          <Divider borderColor={accentGold} opacity={0.4} />

          {/* Date with ornate styling */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={accentGold}
                  fontFamily="serif"
                  fontWeight="600"
                  letterSpacing="3px"
                >
                  {dateInfo.dayOfWeek}
                </Text>
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  color={textSecondary}
                  fontFamily="serif"
                  letterSpacing="2px"
                >
                  {dateInfo.month} {dateInfo.day}, {dateInfo.year}
                </Text>
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontFamily="serif"
                  letterSpacing="1px"
                  mt={2}
                >
                  at {weddingTime}
                </Text>
              </Box>
            </VStack>
          )}

          {/* Venue with elegant presentation */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={textPrimary}
                  fontFamily="serif"
                  fontWeight="500"
                  letterSpacing="2px"
                >
                  {wedding.venue}
                </Text>
                {wedding.address && (
                  <Text
                    fontSize={{ base: "md", md: "lg" }}
                    color={textSecondary}
                    fontFamily="serif"
                    fontStyle="italic"
                    mt={2}
                    maxW="350px"
                  >
                    {wedding.address}
                  </Text>
                )}
              </Box>
            </VStack>
          )}

          <Divider borderColor={accentGold} opacity={0.4} />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="80" height="15" viewBox="0 0 80 15">
                <path d="M5,7 Q20,3 35,7 T65,7 Q75,3 75,7"
                      stroke={accentGold} strokeWidth="1.5" fill="none"/>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentGold}
                fontWeight="500"
                letterSpacing="3px"
              >
                R.S.V.P.
              </Text>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textSecondary} fontFamily="serif">
                  Kindly respond by{" "}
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
                      fontFamily="serif"
                      fontStyle="italic"
                    >
                      {contact.trim()}
                    </Text>
                  ))}
                </VStack>
              )}
            </VStack>
          )}

          {/* Bottom ornate decoration */}
          <Box pt={4}>
            <svg width="120" height="25" viewBox="0 0 120 25">
              <path d="M10,12 Q30,8 50,12 T90,12 Q110,8 110,12"
                    stroke={accentGold} strokeWidth="1.5" fill="none"/>
              <path d="M15,17 Q35,13 55,17 T95,17"
                    stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
              <circle cx="60" cy="12" r="3" fill={accentGold} opacity="0.6"/>
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );

  // Render the selected design
  const renderDesign = () => {
    switch(design) {
      case "modern":
        return <ModernDesign />;
      case "elegant":
        return <ElegantDesign />;
      default:
        return <ClassicDesign />;
    }
  };

  return renderDesign();
};

export default WeddingInvitation;
