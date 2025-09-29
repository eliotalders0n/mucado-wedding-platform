import {
  Box,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const FloralDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textPrimary = useColorModeValue("#2d3748", "white");
  const textSecondary = useColorModeValue("#4a5568", "gray.300");
  const accentPink = useColorModeValue("#d53f8c", "#ed64a6");
  const accentGreen = useColorModeValue("#38a169", "#68d391");
  const accentPeach = useColorModeValue("#ed8936", "#f6ad55");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #fff5f5 0%, #fef7e7 100%)"
      rounded="3xl"
      border="1px solid"
      borderColor="pink.200"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Floral border decorations */}
      <Box position="absolute" top="15px" left="15px" opacity={0.7}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          {/* Rose */}
          <circle cx="25" cy="25" r="12" fill={accentPink} opacity="0.3" />
          <circle cx="25" cy="25" r="8" fill={accentPink} opacity="0.5" />
          <circle cx="25" cy="25" r="4" fill={accentPink} opacity="0.7" />
          {/* Leaves */}
          <ellipse cx="15" cy="35" rx="8" ry="4" fill={accentGreen} opacity="0.4" transform="rotate(45 15 35)" />
          <ellipse cx="35" cy="35" rx="8" ry="4" fill={accentGreen} opacity="0.4" transform="rotate(-45 35 35)" />
          {/* Small flowers */}
          <circle cx="45" cy="15" r="6" fill={accentPeach} opacity="0.4" />
          <circle cx="45" cy="15" r="3" fill={accentPeach} opacity="0.6" />
        </svg>
      </Box>

      <Box position="absolute" top="15px" right="15px" opacity={0.7}>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="75" cy="25" r="12" fill={accentPink} opacity="0.3" />
          <circle cx="75" cy="25" r="8" fill={accentPink} opacity="0.5" />
          <circle cx="75" cy="25" r="4" fill={accentPink} opacity="0.7" />
          <ellipse cx="85" cy="35" rx="8" ry="4" fill={accentGreen} opacity="0.4" transform="rotate(45 85 35)" />
          <ellipse cx="65" cy="35" rx="8" ry="4" fill={accentGreen} opacity="0.4" transform="rotate(-45 65 35)" />
          <circle cx="55" cy="15" r="6" fill={accentPeach} opacity="0.4" />
          <circle cx="55" cy="15" r="3" fill={accentPeach} opacity="0.6" />
        </svg>
      </Box>

      <Box position="absolute" bottom="15px" left="15px" opacity={0.6}>
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path d="M10,40 Q20,30 30,40 T50,40 Q60,30 70,40" stroke={accentGreen} strokeWidth="2" fill="none" opacity="0.6" />
          <circle cx="20" cy="35" r="8" fill={accentPink} opacity="0.3" />
          <circle cx="40" cy="35" r="6" fill={accentPeach} opacity="0.4" />
          <circle cx="60" cy="35" r="7" fill={accentPink} opacity="0.3" />
        </svg>
      </Box>

      <Box position="absolute" bottom="15px" right="15px" opacity={0.6}>
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path d="M10,40 Q20,30 30,40 T50,40 Q60,30 70,40" stroke={accentGreen} strokeWidth="2" fill="none" opacity="0.6" />
          <circle cx="20" cy="35" r="6" fill={accentPeach} opacity="0.4" />
          <circle cx="40" cy="35" r="8" fill={accentPink} opacity="0.3" />
          <circle cx="60" cy="35" r="7" fill={accentPink} opacity="0.3" />
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 5, md: 7 }} textAlign="center">
          {/* Header with floral accent */}
          <VStack spacing={3}>
            <svg width="150" height="30" viewBox="0 0 150 30">
              <path d="M20,15 Q40,5 75,15 T130,15" stroke={accentGreen} strokeWidth="2" fill="none" opacity="0.6" />
              <circle cx="75" cy="15" r="8" fill={accentPink} opacity="0.4" />
              <circle cx="75" cy="15" r="4" fill={accentPink} opacity="0.6" />
              <circle cx="60" cy="10" r="4" fill={accentPeach} opacity="0.5" />
              <circle cx="90" cy="10" r="4" fill={accentPeach} opacity="0.5" />
            </svg>
          </VStack>

          {/* Couple Names */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
            </Text>

            <Box>
              <svg width="80" height="40" viewBox="0 0 80 40">
                <text x="40" y="25" textAnchor="middle" fontSize="20" fill={accentPink} fontFamily="serif" fontStyle="italic">&amp;</text>
                <circle cx="25" cy="20" r="6" fill={accentPink} opacity="0.3" />
                <circle cx="55" cy="20" r="6" fill={accentPink} opacity="0.3" />
                <path d="M10,20 Q25,15 40,20 T70,20" stroke={accentGreen} strokeWidth="1.5" fill="none" opacity="0.5" />
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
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
              Invite you to celebrate their union
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              lineHeight="1.6"
            >
              in marriage
            </Text>
          </VStack>

          <Divider borderColor={accentPink} opacity={0.4} />

          {/* Date with floral styling */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={accentPink}
                  fontFamily="serif"
                  fontWeight="500"
                  letterSpacing="2px"
                >
                  {dateInfo.dayOfWeek}
                </Text>
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  color={textSecondary}
                  fontFamily="serif"
                  letterSpacing="1px"
                >
                  {dateInfo.month} {dateInfo.day}, {dateInfo.year}
                </Text>
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontFamily="serif"
                  mt={2}
                >
                  at {weddingTime}
                </Text>
              </Box>
            </VStack>
          )}

          {/* Venue */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={textPrimary}
                  fontFamily="serif"
                  fontWeight="400"
                  letterSpacing="1px"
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

          <Divider borderColor={accentPink} opacity={0.4} />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="100" height="20" viewBox="0 0 100 20">
                <path d="M10,10 Q30,5 50,10 T90,10" stroke={accentPink} strokeWidth="1.5" fill="none" />
                <circle cx="50" cy="10" r="4" fill={accentPink} opacity="0.4" />
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentPink}
                fontWeight="400"
                letterSpacing="2px"
                fontStyle="italic"
              >
                Please Respond
              </Text>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textSecondary} fontFamily="serif">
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

          {/* Bottom floral decoration */}
          <Box pt={4}>
            <svg width="180" height="30" viewBox="0 0 180 30">
              <path d="M20,15 Q50,10 90,15 T160,15" stroke={accentGreen} strokeWidth="1.5" fill="none" opacity="0.6" />
              <circle cx="40" cy="12" r="5" fill={accentPink} opacity="0.4" />
              <circle cx="90" cy="12" r="6" fill={accentPeach} opacity="0.4" />
              <circle cx="140" cy="12" r="5" fill={accentPink} opacity="0.4" />
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default FloralDesign;