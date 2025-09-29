import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const BotanicalDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textPrimary = useColorModeValue("#2f855a", "#68d391");
  const textSecondary = useColorModeValue("#38a169", "#9ae6b4");
  const textDark = useColorModeValue("#1a202c", "#e2e8f0");
  const leafGreen = useColorModeValue("#48bb78", "#68d391");
  const darkGreen = useColorModeValue("#2f855a", "#38a169");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #f0fff4 0%, #f7fafc 50%, #edf2f7 100%)"
      rounded="3xl"
      border="2px solid"
      borderColor="green.200"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Botanical border decorations */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" opacity={0.1} zIndex={0}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Left side eucalyptus branch */}
          <g transform="translate(20, 50)">
            {/* Main stem */}
            <line x1="30" y1="0" x2="30" y2="300" stroke={leafGreen} strokeWidth="3" />
            {/* Eucalyptus leaves */}
            <ellipse cx="15" cy="40" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(-30 15 40)" />
            <ellipse cx="45" cy="60" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(30 45 60)" />
            <ellipse cx="10" cy="80" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(-45 10 80)" />
            <ellipse cx="50" cy="100" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(45 50 100)" />
            <ellipse cx="15" cy="120" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(-30 15 120)" />
            <ellipse cx="45" cy="140" rx="15" ry="8" fill={leafGreen} opacity="0.6" transform="rotate(30 45 140)" />
          </g>

          {/* Right side fern */}
          <g transform="translate(430, 80)">
            <line x1="30" y1="0" x2="30" y2="250" stroke={darkGreen} strokeWidth="2" />
            {/* Fern fronds */}
            <path d="M30,40 Q20,35 15,40 Q25,45 30,40" fill={leafGreen} opacity="0.5" />
            <path d="M30,40 Q40,35 45,40 Q35,45 30,40" fill={leafGreen} opacity="0.5" />
            <path d="M30,70 Q18,65 12,70 Q22,75 30,70" fill={leafGreen} opacity="0.5" />
            <path d="M30,70 Q42,65 48,70 Q38,75 30,70" fill={leafGreen} opacity="0.5" />
            <path d="M30,100 Q20,95 15,100 Q25,105 30,100" fill={leafGreen} opacity="0.5" />
            <path d="M30,100 Q40,95 45,100 Q35,105 30,100" fill={leafGreen} opacity="0.5" />
          </g>

          {/* Bottom botanical elements */}
          <g transform="translate(100, 600)">
            {/* Small flowers */}
            <circle cx="50" cy="20" r="8" fill="white" stroke={leafGreen} strokeWidth="2" opacity="0.8" />
            <circle cx="50" cy="20" r="3" fill={leafGreen} opacity="0.6" />
            <circle cx="150" cy="30" r="6" fill="white" stroke={leafGreen} strokeWidth="1.5" opacity="0.8" />
            <circle cx="150" cy="30" r="2" fill={leafGreen} opacity="0.6" />
            <circle cx="250" cy="25" r="7" fill="white" stroke={leafGreen} strokeWidth="2" opacity="0.8" />
            <circle cx="250" cy="25" r="2.5" fill={leafGreen} opacity="0.6" />
          </g>
        </svg>
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 8, md: 10 }} textAlign="center">
          {/* Nature-inspired header */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
            >
              Love grows in the garden of life
            </Text>
          </VStack>

          {/* Couple Names with botanical styling */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              letterSpacing="1px"
              fontStyle="italic"
            >
              {firstName}
            </Text>
            <VStack spacing={2}>
              {/* Botanical divider */}
              <Box position="relative">
                <svg width="80" height="30" viewBox="0 0 80 30">
                  <line x1="0" y1="15" x2="25" y2="15" stroke={leafGreen} strokeWidth="1" />
                  <line x1="55" y1="15" x2="80" y2="15" stroke={leafGreen} strokeWidth="1" />
                  <circle cx="40" cy="15" r="8" fill="white" stroke={leafGreen} strokeWidth="2" />
                  <circle cx="40" cy="15" r="3" fill={leafGreen} />
                </svg>
              </Box>
            </VStack>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              letterSpacing="1px"
              fontStyle="italic"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textDark}
              fontWeight="300"
              letterSpacing="1px"
              lineHeight="1.8"
            >
              request the pleasure of your company
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
            >
              at their wedding celebration
            </Text>
          </VStack>

          {/* Date with natural styling */}
          {dateInfo && (
            <VStack spacing={3}>
              <Box w="60px" h="2px" bg={leafGreen} opacity={0.6} />
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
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
                color={textSecondary}
                fontWeight="300"
                letterSpacing="2px"
              >
                {weddingTime}
              </Text>
              <Box w="60px" h="2px" bg={leafGreen} opacity={0.6} />
            </VStack>
          )}

          {/* Venue with garden theme */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
                fontStyle="italic"
              >
                {wedding.venue}
              </Text>
              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textDark}
                  fontWeight="300"
                  textAlign="center"
                  letterSpacing="1px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section with botanical elements */}
          {showRSVP && (
            <VStack spacing={4} pt={6}>
              <Box position="relative">
                <svg width="100" height="20" viewBox="0 0 100 20">
                  <line x1="0" y1="10" x2="30" y2="10" stroke={leafGreen} strokeWidth="1" />
                  <line x1="70" y1="10" x2="100" y2="10" stroke={leafGreen} strokeWidth="1" />
                  <ellipse cx="50" cy="10" rx="12" ry="6" fill={leafGreen} opacity="0.3" />
                  <text x="50" y="14" textAnchor="middle" fontSize="8" fill={textPrimary}>RSVP</text>
                </svg>
              </Box>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textSecondary} fontWeight="300" letterSpacing="1px">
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
                      color={textDark}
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

export default BotanicalDesign;