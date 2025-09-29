import {
  Box,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const GeometricDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textPrimary = useColorModeValue("#1a202c", "white");
  const textSecondary = useColorModeValue("#4a5568", "gray.300");
  const accentTeal = useColorModeValue("#319795", "#4fd1c7");
  const accentCopper = useColorModeValue("#c05621", "#ed8936");
  const accentNavy = useColorModeValue("#2d3748", "#4a5568");

  return (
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
      transform={isHovered ? "translateY(-4px)" : "translateY(0)"}
      transition="all 0.3s ease"
    >
      {/* Geometric patterns */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" opacity={0.1} zIndex={0}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Hexagonal patterns */}
          <defs>
            <pattern id="hexPattern" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
              <polygon points="30,2 50,15 50,37 30,50 10,37 10,15" fill="none" stroke={accentTeal} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexPattern)" />

          {/* Triangular accents */}
          <polygon points="0,0 100,0 50,87" fill={accentTeal} opacity="0.1" />
          <polygon points="400,0 500,0 450,87" fill={accentCopper} opacity="0.1" />
          <polygon points="0,613 100,613 50,700" fill={accentCopper} opacity="0.1" />
          <polygon points="400,613 500,613 450,700" fill={accentTeal} opacity="0.1" />
        </svg>
      </Box>

      {/* Main geometric accent */}
      <Box position="absolute" top="30px" left="30px" right="30px" zIndex={1}>
        <svg width="100%" height="60" viewBox="0 0 440 60">
          <polygon points="220,5 235,25 220,45 205,25" fill={accentTeal} />
          <polygon points="180,15 200,15 190,35" fill={accentCopper} opacity="0.7" />
          <polygon points="240,15 260,15 250,35" fill={accentCopper} opacity="0.7" />
          <rect x="160" y="25" width="120" height="2" fill={accentNavy} />
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={2} pt="120px">
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Couple Names */}
          <VStack spacing={6}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={textPrimary}
              fontWeight="200"
              letterSpacing="6px"
              textTransform="uppercase"
              position="relative"
            >
              {firstName}
              <Box
                position="absolute"
                bottom="-10px"
                left="50%"
                transform="translateX(-50%)"
                w="60px"
                h="2px"
                bg={accentTeal}
              />
            </Text>

            <Box py={4}>
              <svg width="120" height="40" viewBox="0 0 120 40">
                <polygon points="60,5 75,20 60,35 45,20" fill={accentCopper} />
                <polygon points="30,15 45,15 37.5,25" fill={accentTeal} opacity="0.6" />
                <polygon points="75,15 90,15 82.5,25" fill={accentTeal} opacity="0.6" />
                <rect x="15" y="19" width="90" height="2" fill={accentNavy} opacity="0.5" />
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={textPrimary}
              fontWeight="200"
              letterSpacing="6px"
              textTransform="uppercase"
              position="relative"
            >
              {secondName}
              <Box
                position="absolute"
                bottom="-10px"
                left="50%"
                transform="translateX(-50%)"
                w="60px"
                h="2px"
                bg={accentTeal}
              />
            </Text>
          </VStack>

          {/* Invitation text */}
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={textSecondary}
            fontWeight="300"
            letterSpacing="3px"
            lineHeight="1.8"
            textTransform="uppercase"
          >
            Together We Begin
          </Text>

          {/* Date in geometric layout */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box
                position="relative"
                p={6}
                border="2px solid"
                borderColor={accentTeal}
                bg="white"
                transform="rotate(45deg)"
                w="120px"
                h="120px"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <VStack spacing={1} transform="rotate(-45deg)">
                  <Text
                    fontSize="3xl"
                    color={accentTeal}
                    fontWeight="300"
                    lineHeight="1"
                  >
                    {dateInfo.day}
                  </Text>
                  <Text
                    fontSize="xs"
                    color={textSecondary}
                    fontWeight="500"
                    letterSpacing="1px"
                    textTransform="uppercase"
                  >
                    {dateInfo.month.substring(0, 3)}
                  </Text>
                </VStack>
              </Box>

              <HStack spacing={8} align="center">
                <VStack spacing={1}>
                  <Text
                    fontSize="sm"
                    color={textSecondary}
                    fontWeight="500"
                    letterSpacing="2px"
                    textTransform="uppercase"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                  <Box w="40px" h="1px" bg={accentCopper} />
                </VStack>

                <VStack spacing={1}>
                  <Text
                    fontSize="sm"
                    color={textSecondary}
                    fontWeight="500"
                    letterSpacing="2px"
                    textTransform="uppercase"
                  >
                    {weddingTime}
                  </Text>
                  <Box w="40px" h="1px" bg={accentCopper} />
                </VStack>
              </HStack>

              <Text
                fontSize="lg"
                color={textPrimary}
                fontWeight="300"
                letterSpacing="4px"
                textTransform="uppercase"
              >
                {dateInfo.year}
              </Text>
            </VStack>
          )}

          {/* Venue in geometric frame */}
          {wedding.venue && (
            <VStack spacing={4}>
              <Box position="relative">
                <svg width="200" height="20" viewBox="0 0 200 20">
                  <polygon points="100,2 115,10 100,18 85,10" fill={accentTeal} />
                  <polygon points="60,6 80,6 70,14" fill={accentCopper} opacity="0.7" />
                  <polygon points="120,6 140,6 130,14" fill={accentCopper} opacity="0.7" />
                  <rect x="40" y="9" width="120" height="2" fill={accentNavy} opacity="0.5" />
                </svg>
              </Box>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="3px"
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
                  maxW="300px"
                  letterSpacing="1px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4} pt={6}>
              <Box position="relative">
                <svg width="150" height="30" viewBox="0 0 150 30">
                  <polygon points="75,5 90,15 75,25 60,15" fill={accentCopper} />
                  <polygon points="45,10 60,10 52.5,20" fill={accentTeal} opacity="0.6" />
                  <polygon points="90,10 105,10 97.5,20" fill={accentTeal} opacity="0.6" />
                  <rect x="30" y="14" width="90" height="2" fill={accentNavy} opacity="0.5" />
                </svg>
              </Box>

              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={accentTeal}
                fontWeight="300"
                letterSpacing="4px"
                textTransform="uppercase"
              >
                R·S·V·P
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="sm"
                  color={textSecondary}
                  fontWeight="300"
                  letterSpacing="2px"
                  textTransform="uppercase"
                >
                  By {new Date(wedding.rsvpDate).toLocaleDateString("en-US", {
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
                      letterSpacing="1px"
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

      {/* Bottom geometric accent */}
      <Box position="absolute" bottom="30px" left="30px" right="30px" zIndex={1}>
        <svg width="100%" height="40" viewBox="0 0 440 40">
          <polygon points="220,35 235,15 220,5 205,15" fill={accentCopper} />
          <polygon points="180,25 200,25 190,5" fill={accentTeal} opacity="0.7" />
          <polygon points="240,25 260,25 250,5" fill={accentTeal} opacity="0.7" />
          <rect x="160" y="15" width="120" height="2" fill={accentNavy} />
        </svg>
      </Box>
    </Card>
  );
};

export default GeometricDesign;