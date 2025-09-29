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

const ArtDecoDesign = ({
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
  const accentGold = useColorModeValue("#d4af37", "#f7dd43");
  const accentBlack = useColorModeValue("#2d3748", "#4a5568");
  const accentPlatinum = useColorModeValue("#e2e8f0", "#cbd5e0");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)"
      rounded="none"
      border="3px solid"
      borderColor={accentGold}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-4px)" : "translateY(0)"}
      transition="all 0.3s ease"
    >
      {/* Art Deco geometric patterns */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" opacity={0.1}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Radiating sunburst patterns */}
          <defs>
            <pattern id="decoPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <g stroke={accentGold} strokeWidth="1" fill="none">
                <path d="M50,10 L50,90" />
                <path d="M10,50 L90,50" />
                <path d="M25,25 L75,75" />
                <path d="M75,25 L25,75" />
                <circle cx="50" cy="50" r="20" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#decoPattern)" />
        </svg>
      </Box>

      {/* Art Deco corner ornaments */}
      <Box position="absolute" top="20px" left="20px">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M10,70 L40,40 L70,70" />
            <path d="M10,60 L40,30 L70,60" />
            <path d="M10,50 L40,20 L70,50" />
            <path d="M10,40 L40,10 L70,40" />
          </g>
          <g fill={accentGold} opacity="0.3">
            <polygon points="40,10 50,20 40,30 30,20" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" top="20px" right="20px">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M70,70 L40,40 L10,70" />
            <path d="M70,60 L40,30 L10,60" />
            <path d="M70,50 L40,20 L10,50" />
            <path d="M70,40 L40,10 L10,40" />
          </g>
          <g fill={accentGold} opacity="0.3">
            <polygon points="40,10 50,20 40,30 30,20" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" left="20px">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M10,10 L40,40 L70,10" />
            <path d="M10,20 L40,50 L70,20" />
            <path d="M10,30 L40,60 L70,30" />
            <path d="M10,40 L40,70 L70,40" />
          </g>
          <g fill={accentGold} opacity="0.3">
            <polygon points="40,70 50,60 40,50 30,60" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" right="20px">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M70,10 L40,40 L10,10" />
            <path d="M70,20 L40,50 L10,20" />
            <path d="M70,30 L40,60 L10,30" />
            <path d="M70,40 L40,70 L10,40" />
          </g>
          <g fill={accentGold} opacity="0.3">
            <polygon points="40,70 50,60 40,50 30,60" />
          </g>
        </svg>
      </Box>

      {/* Central Art Deco sunburst */}
      <Box position="absolute" top="30px" left="50%" transform="translateX(-50%)">
        <svg width="200" height="60" viewBox="0 0 200 60">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M100,50 L100,10" />
            <path d="M100,50 L85,15" />
            <path d="M100,50 L115,15" />
            <path d="M100,50 L70,20" />
            <path d="M100,50 L130,20" />
            <path d="M100,50 L60,30" />
            <path d="M100,50 L140,30" />
            <path d="M100,50 L50,40" />
            <path d="M100,50 L150,40" />
          </g>
          <circle cx="100" cy="50" r="8" fill={accentGold} />
          <circle cx="100" cy="50" r="4" fill={accentBlack} />
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 12 }} position="relative" zIndex={1} pt="120px">
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Art Deco header */}
          <VStack spacing={4}>
            <svg width="300" height="40" viewBox="0 0 300 40">
              <g stroke={accentGold} strokeWidth="2" fill="none">
                <rect x="50" y="15" width="200" height="10" />
                <polygon points="40,20 50,15 50,25" fill={accentGold} />
                <polygon points="260,20 250,15 250,25" fill={accentGold} />
                <rect x="130" y="10" width="40" height="20" fill={accentGold} />
                <polygon points="150,10 160,5 140,5" fill={accentGold} />
              </g>
            </svg>

            <Text
              fontSize={{ base: "sm", md: "md" }}
              color={accentPlatinum}
              fontFamily="sans-serif"
              fontWeight="300"
              letterSpacing="4px"
              textTransform="uppercase"
            >
              Join Us in Celebration
            </Text>
          </VStack>

          {/* Couple Names in Art Deco style */}
          <VStack spacing={6}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={accentGold}
              fontWeight="100"
              letterSpacing="8px"
              textTransform="uppercase"
              textShadow="0 2px 4px rgba(212,175,55,0.3)"
              position="relative"
            >
              {firstName}
              <Box
                position="absolute"
                bottom="-10px"
                left="20%"
                w="60%"
                h="2px"
                bg={accentGold}
              />
              <Box
                position="absolute"
                bottom="-15px"
                left="30%"
                w="40%"
                h="1px"
                bg={accentPlatinum}
                opacity={0.6}
              />
            </Text>

            <Box py={4}>
              <svg width="150" height="60" viewBox="0 0 150 60">
                <g stroke={accentGold} strokeWidth="2" fill="none">
                  <polygon points="75,15 85,25 75,35 65,25" />
                  <polygon points="75,25 90,25 85,35 65,35 60,25" />
                </g>
                <polygon points="75,20 80,25 75,30 70,25" fill={accentGold} />
                {/* Side geometric elements */}
                <g stroke={accentPlatinum} strokeWidth="1" fill="none">
                  <rect x="30" y="25" width="20" height="10" />
                  <rect x="100" y="25" width="20" height="10" />
                  <polygon points="25,30 30,25 30,35" fill={accentPlatinum} opacity="0.6" />
                  <polygon points="125,30 120,25 120,35" fill={accentPlatinum} opacity="0.6" />
                </g>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="sans-serif"
              color={accentGold}
              fontWeight="100"
              letterSpacing="8px"
              textTransform="uppercase"
              textShadow="0 2px 4px rgba(212,175,55,0.3)"
              position="relative"
            >
              {secondName}
              <Box
                position="absolute"
                bottom="-10px"
                left="20%"
                w="60%"
                h="2px"
                bg={accentGold}
              />
              <Box
                position="absolute"
                bottom="-15px"
                left="30%"
                w="40%"
                h="1px"
                bg={accentPlatinum}
                opacity={0.6}
              />
            </Text>
          </VStack>

          {/* Invitation text */}
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={accentPlatinum}
            fontWeight="300"
            letterSpacing="4px"
            lineHeight="1.8"
            textTransform="uppercase"
            maxW="400px"
          >
            Request Your Presence at Their Union
          </Text>

          {/* Date in Art Deco geometric frame */}
          {dateInfo && (
            <VStack spacing={6}>
              <Box
                position="relative"
                bg={accentGold}
                p={6}
                clipPath="polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)"
              >
                <VStack spacing={2} color={accentBlack}>
                  <Text
                    fontSize={{ base: "2xl", md: "3xl" }}
                    fontWeight="100"
                    letterSpacing="4px"
                    textTransform="uppercase"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                  <HStack spacing={4} align="center">
                    <Text
                      fontSize={{ base: "xl", md: "2xl" }}
                      fontWeight="200"
                      letterSpacing="2px"
                    >
                      {dateInfo.month.substring(0, 3)}
                    </Text>
                    <Box
                      fontSize={{ base: "4xl", md: "5xl" }}
                      fontWeight="100"
                      lineHeight="1"
                      letterSpacing="2px"
                    >
                      {dateInfo.day}
                    </Box>
                    <Text
                      fontSize={{ base: "xl", md: "2xl" }}
                      fontWeight="200"
                      letterSpacing="2px"
                    >
                      {dateInfo.year}
                    </Text>
                  </HStack>
                  <Text
                    fontSize={{ base: "md", md: "lg" }}
                    fontWeight="300"
                    letterSpacing="3px"
                    textTransform="uppercase"
                    mt={2}
                  >
                    {weddingTime}
                  </Text>
                </VStack>
              </Box>

              {/* Decorative side elements */}
              <HStack spacing={8} align="center">
                <svg width="60" height="20" viewBox="0 0 60 20">
                  <g stroke={accentGold} strokeWidth="2" fill="none">
                    <polygon points="10,10 20,5 30,10 20,15" />
                    <polygon points="30,10 40,5 50,10 40,15" />
                  </g>
                </svg>

                <svg width="60" height="20" viewBox="0 0 60 20">
                  <g stroke={accentGold} strokeWidth="2" fill="none">
                    <polygon points="10,10 20,5 30,10 20,15" />
                    <polygon points="30,10 40,5 50,10 40,15" />
                  </g>
                </svg>
              </HStack>
            </VStack>
          )}

          {/* Venue in Art Deco style */}
          {wedding.venue && (
            <VStack spacing={4}>
              <svg width="250" height="30" viewBox="0 0 250 30">
                <g stroke={accentGold} strokeWidth="2" fill="none">
                  <rect x="50" y="10" width="150" height="10" />
                  <polygon points="40,15 50,10 50,20" fill={accentGold} />
                  <polygon points="210,15 200,10 200,20" fill={accentGold} />
                  <rect x="110" y="5" width="30" height="20" fill={accentGold} />
                </g>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={accentGold}
                fontWeight="200"
                letterSpacing="4px"
                textTransform="uppercase"
              >
                {wedding.venue}
              </Text>

              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={accentPlatinum}
                  fontWeight="300"
                  textAlign="center"
                  maxW="350px"
                  letterSpacing="2px"
                  textTransform="uppercase"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={6} pt={6}>
              <svg width="200" height="40" viewBox="0 0 200 40">
                <g stroke={accentGold} strokeWidth="2" fill="none">
                  <polygon points="100,5 120,20 100,35 80,20" />
                  <polygon points="60,15 80,20 60,25" fill={accentGold} />
                  <polygon points="140,15 120,20 140,25" fill={accentGold} />
                  <rect x="20" y="18" width="30" height="4" fill={accentPlatinum} opacity="0.6" />
                  <rect x="150" y="18" width="30" height="4" fill={accentPlatinum} opacity="0.6" />
                </g>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="sans-serif"
                color={accentGold}
                fontWeight="100"
                letterSpacing="6px"
                textTransform="uppercase"
              >
                R·S·V·P
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={accentPlatinum}
                  fontWeight="300"
                  letterSpacing="3px"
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
                      color={accentPlatinum}
                      fontWeight="300"
                      letterSpacing="1px"
                      textTransform="uppercase"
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

      {/* Bottom Art Deco decoration */}
      <Box position="absolute" bottom="30px" left="50%" transform="translateX(-50%)">
        <svg width="200" height="60" viewBox="0 0 200 60">
          <g stroke={accentGold} strokeWidth="2" fill="none">
            <path d="M100,10 L100,50" />
            <path d="M100,10 L85,45" />
            <path d="M100,10 L115,45" />
            <path d="M100,10 L70,40" />
            <path d="M100,10 L130,40" />
            <path d="M100,10 L60,30" />
            <path d="M100,10 L140,30" />
            <path d="M100,10 L50,20" />
            <path d="M100,10 L150,20" />
          </g>
          <circle cx="100" cy="10" r="8" fill={accentGold} />
          <circle cx="100" cy="10" r="4" fill={accentBlack} />
        </svg>
      </Box>
    </Card>
  );
};

export default ArtDecoDesign;