import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const CelestialDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textLight = useColorModeValue("#ffffff", "#f7fafc");
  const textGold = useColorModeValue("#ffd700", "#fbbf24");
  const textSilver = useColorModeValue("#e2e8f0", "#cbd5e0");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #1a202c 0%, #2d3748 30%, #1a1b23 60%, #0f1419 100%)"
      rounded="2xl"
      border="1px solid"
      borderColor="gray.700"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Stars and constellation background */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" zIndex={0}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Stars */}
          <circle cx="80" cy="80" r="2" fill="#ffd700" opacity="0.9">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="420" cy="120" r="1.5" fill="#ffffff" opacity="0.8">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="4s" repeatCount="indefinite" />
          </circle>
          <circle cx="150" cy="150" r="1" fill="#ffd700" opacity="0.7" />
          <circle cx="350" cy="180" r="2" fill="#ffffff" opacity="0.9" />
          <circle cx="100" cy="200" r="1.5" fill="#ffd700" opacity="0.6" />
          <circle cx="450" cy="250" r="1" fill="#ffffff" opacity="0.8" />
          <circle cx="200" cy="300" r="2" fill="#ffd700" opacity="0.7">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="5s" repeatCount="indefinite" />
          </circle>
          <circle cx="380" cy="350" r="1.5" fill="#ffffff" opacity="0.6" />
          <circle cx="120" cy="400" r="1" fill="#ffd700" opacity="0.9" />
          <circle cx="320" cy="450" r="2" fill="#ffffff" opacity="0.8" />
          <circle cx="70" cy="500" r="1.5" fill="#ffd700" opacity="0.5" />
          <circle cx="430" cy="520" r="1" fill="#ffffff" opacity="0.7" />

          {/* Constellation lines */}
          <g stroke="#ffd700" strokeWidth="0.5" opacity="0.4">
            <line x1="80" y1="80" x2="150" y2="150" />
            <line x1="150" y1="150" x2="200" y2="300" />
            <line x1="350" y1="180" x2="380" y2="350" />
            <line x1="380" y1="350" x2="320" y2="450" />
          </g>

          {/* Moon phases */}
          <g transform="translate(400, 60)">
            <circle cx="0" cy="0" r="15" fill="none" stroke={textGold} strokeWidth="1" opacity="0.6" />
            <path d="M-10,-10 A15,15 0 0,1 -10,10 A10,10 0 0,0 -10,-10" fill={textGold} opacity="0.8" />
          </g>

          <g transform="translate(50, 550)">
            <circle cx="0" cy="0" r="12" fill={textSilver} opacity="0.7" />
            <circle cx="3" cy="-2" r="2" fill="#1a202c" opacity="0.9" />
            <circle cx="-2" cy="4" r="1.5" fill="#1a202c" opacity="0.7" />
          </g>
        </svg>
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 8, md: 10 }} textAlign="center">
          {/* Celestial header */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textGold}
              fontWeight="300"
              letterSpacing="3px"
              textTransform="uppercase"
            >
              Written in the stars
            </Text>
          </VStack>

          {/* Couple Names with celestial glow */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textLight}
              fontWeight="300"
              letterSpacing="2px"
              fontStyle="italic"
              textShadow="0 0 20px rgba(255, 215, 0, 0.5)"
            >
              {firstName}
            </Text>
            <VStack spacing={2}>
              {/* Celestial divider */}
              <Box position="relative">
                <svg width="100" height="40" viewBox="0 0 100 40">
                  <line x1="0" y1="20" x2="35" y2="20" stroke={textGold} strokeWidth="1" opacity="0.7" />
                  <line x1="65" y1="20" x2="100" y2="20" stroke={textGold} strokeWidth="1" opacity="0.7" />
                  <g transform="translate(50, 20)">
                    <circle r="8" fill="none" stroke={textGold} strokeWidth="1" />
                    <circle r="4" fill={textGold} opacity="0.8" />
                    <circle cx="0" cy="-12" r="1" fill={textLight} opacity="0.9" />
                    <circle cx="12" cy="-6" r="0.5" fill={textLight} opacity="0.7" />
                    <circle cx="-10" cy="8" r="1" fill={textLight} opacity="0.8" />
                  </g>
                </svg>
              </Box>
            </VStack>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textLight}
              fontWeight="300"
              letterSpacing="2px"
              fontStyle="italic"
              textShadow="0 0 20px rgba(255, 215, 0, 0.5)"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSilver}
              fontWeight="300"
              letterSpacing="2px"
              lineHeight="1.8"
              textTransform="uppercase"
            >
              invite you to witness their cosmic union
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textGold}
              fontWeight="300"
              letterSpacing="1px"
              fontStyle="italic"
            >
              as two souls become one under the endless sky
            </Text>
          </VStack>

          {/* Date with stellar styling */}
          {dateInfo && (
            <VStack spacing={3}>
              <Box w="2px" h="40px" bg={textGold} opacity={0.6} />
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={textLight}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
                textShadow="0 0 15px rgba(255, 255, 255, 0.3)"
              >
                {new Date(wedding.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textGold}
                fontWeight="300"
                letterSpacing="2px"
              >
                {weddingTime}
              </Text>
              <Box w="2px" h="40px" bg={textGold} opacity={0.6} />
            </VStack>
          )}

          {/* Venue with cosmic theme */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textLight}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
                fontStyle="italic"
                textShadow="0 0 10px rgba(255, 255, 255, 0.2)"
              >
                {wedding.venue}
              </Text>
              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSilver}
                  fontWeight="300"
                  textAlign="center"
                  letterSpacing="1px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section with celestial elements */}
          {showRSVP && (
            <VStack spacing={4} pt={6}>
              <Box position="relative">
                <svg width="120" height="30" viewBox="0 0 120 30">
                  <line x1="0" y1="15" x2="40" y2="15" stroke={textGold} strokeWidth="1" opacity="0.7" />
                  <line x1="80" y1="15" x2="120" y2="15" stroke={textGold} strokeWidth="1" opacity="0.7" />
                  <g transform="translate(60, 15)">
                    <circle r="10" fill="none" stroke={textGold} strokeWidth="1" opacity="0.8" />
                    <circle cx="0" cy="-15" r="1" fill={textLight} />
                    <circle cx="12" cy="-8" r="0.5" fill={textLight} />
                    <circle cx="-10" cy="10" r="1" fill={textLight} />
                  </g>
                  <text x="60" y="20" textAnchor="middle" fontSize="10" fill={textGold} letterSpacing="2px">RSVP</text>
                </svg>
              </Box>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textSilver} fontWeight="300" letterSpacing="1px">
                  by {new Date(wedding.rsvpDate).toLocaleDateString("en-US", {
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
                      color={textLight}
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
    </Card>
  );
};

export default CelestialDesign;