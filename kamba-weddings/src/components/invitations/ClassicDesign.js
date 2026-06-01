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

const ClassicDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const bgColor = useColorModeValue("#f8f6f3", "gray.800");
  const textPrimary = useColorModeValue("#2d3748", "white");
  const textSecondary = useColorModeValue("#4a5568", "gray.300");
  const accentGreen = useColorModeValue("#38a169", "#68d391");
  const accentGold = useColorModeValue("#d4af37", "#f7dd43");
  const borderColor = useColorModeValue("gray.200", "gray.600");

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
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

      <CardBody p={{ base: 5, md: 6 }} position="relative" zIndex={1}>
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
            {invitationCopy?.nameConnector && (
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={accentGreen}
                fontWeight="500"
                fontFamily="serif"
              >
                {invitationCopy.nameConnector}
              </Text>
            )}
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
              {invitationCopy?.inviteLine1 || "You are warmly invited"}
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              lineHeight="1.6"
            >
              {invitationCopy?.inviteLine2 || "to this event."}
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

export default ClassicDesign;
