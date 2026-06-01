import { Box, Card, CardBody, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

const ink = "#b9afa1";
const textInk = "#b4a897";

const WreathMonogramDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const coupleParts = wedding.couple
    ? wedding.couple
        .split(/\s*(?:&|and)\s*/i)
        .map((part) => part.trim())
        .filter(Boolean)
    : [];
  const firstDisplayName = coupleParts[0] || firstName;
  const secondDisplayName = coupleParts[1] || secondName;

  const formattedDate = wedding.date
    ? new Date(wedding.date).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "October 12, 2019";

  const venueLines = wedding.address
    ? wedding.address
        .split(",")
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 2)
    : ["24156 Country Lane", "Charleston, South Carolina"];

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
      w={{ base: "320px", sm: "360px", md: "400px" }}
      mx="auto"
      bg="#fcfaf5"
      rounded="none"
      border="1px solid"
      borderColor="#f0ece2"
      shadow="xl"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-2px)" : "translateY(0)"}
      transition="transform 0.25s ease, box-shadow 0.25s ease"
    >
      <Box
        position="absolute"
        inset="0"
        bg="
          radial-gradient(circle at 22% 16%, rgba(255,255,255,0.72), transparent 22%),
          radial-gradient(circle at 78% 84%, rgba(255,255,255,0.46), transparent 18%),
          linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(252,250,245,0.92) 100%)
        "
        pointerEvents="none"
      />

      <CardBody
        p={{ base: 5, md: 6 }}
        position="relative"
        zIndex={1}
        minH={{ base: "448px", md: "560px" }}
      >
        <VStack h="full" justify="space-between" textAlign="center">
          <VStack spacing={{ base: 6, md: 8 }} pt={{ base: 4, md: 5 }}>
            <VStack spacing={{ base: 2, md: 3 }}>
              <Text
                fontSize={{ base: "22px", md: "28px" }}
                color={ink}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="500"
                letterSpacing={{ base: "0.22em", md: "0.28em" }}
                textTransform="uppercase"
              >
                {`${firstDisplayName.charAt(0).toUpperCase()} | ${secondDisplayName
                  .charAt(0)
                  .toUpperCase()}`}
              </Text>
              <Box
                as="svg"
                viewBox="0 0 110 28"
                width={{ base: "52px", md: "60px" }}
                height={{ base: "14px", md: "16px" }}
                color={ink}
                aria-hidden="true"
              >
                <path
                  d="M8 14C20 6 33 8 44 14C55 20 68 22 102 9"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M8 14C12 18 16 20 22 19"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  fill="none"
                  strokeLinecap="round"
                />
              </Box>
            </VStack>

            <VStack spacing={{ base: 2, md: 3 }}>
              <Text
                fontSize={{ base: "20px", md: "24px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="500"
                letterSpacing={{ base: "0.14em", md: "0.18em" }}
                textTransform="uppercase"
              >
                {firstDisplayName}
              </Text>
              {invitationCopy?.andConnector && (
                <Text
                  fontSize={{ base: "22px", md: "28px" }}
                  color={textInk}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontStyle="italic"
                  lineHeight="1"
                >
                  {invitationCopy.andConnector}
                </Text>
              )}
              <Text
                fontSize={{ base: "20px", md: "24px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="500"
                letterSpacing={{ base: "0.14em", md: "0.18em" }}
                textTransform="uppercase"
              >
                {secondDisplayName}
              </Text>
            </VStack>

            <VStack spacing={1} maxW="260px">
              <Text
                fontSize={{ base: "14px", md: "16px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                lineHeight="1.2"
              >
                with full hearts,
              </Text>
              <Text
                fontSize={{ base: "14px", md: "16px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                lineHeight="1.2"
              >
                {invitationCopy?.inviteLine2 || "joyfully invite you"}
              </Text>
            </VStack>

            <VStack spacing={1}>
              <Text
                fontSize={{ base: "11px", md: "12px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.2em"
                textTransform="uppercase"
              >
                {formattedDate}
              </Text>
              <Text
                fontSize={{ base: "11px", md: "12px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.2em"
                textTransform="uppercase"
              >
                {weddingTime
                  ? weddingTime.replace(/\s?(AM|PM)$/i, " in the afternoon")
                  : "Four in the afternoon"}
              </Text>
              <Text
                fontSize={{ base: "11px", md: "12px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.2em"
                textTransform="uppercase"
              >
                {wedding.venue || "Emery Estates"}
              </Text>
              {venueLines.map((line, index) => (
                <Text
                  key={`${line}-${index}`}
                  fontSize={{ base: "11px", md: "12px" }}
                  color={textInk}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="600"
                  letterSpacing="0.18em"
                  textTransform="uppercase"
                >
                  {line}
                </Text>
              ))}
            </VStack>
          </VStack>

          {showRSVP && (
            <Text
              pt={{ base: 4, md: 5 }}
              fontSize={{ base: "20px", md: "24px" }}
              color={ink}
              fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
              lineHeight="1"
            >
              {invitationCopy?.followLine || "program to follow"}
            </Text>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export default WreathMonogramDesign;
