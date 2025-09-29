import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const SunsetDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textLight = useColorModeValue("#ffffff", "#f7fafc");
  const textWarm = useColorModeValue("#fed7aa", "#fbbf24");
  const textDark = useColorModeValue("#1a202c", "#e2e8f0");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(180deg, #ff7e5f 0%, #feb47b 30%, #ffb74d 60%, #ffa726 80%, #ff8a65 100%)"
      rounded="2xl"
      border="none"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Mountain silhouette */}
      <Box position="absolute" bottom="0" left="0" right="0" zIndex={1}>
        <svg width="100%" height="120" viewBox="0 0 500 120" preserveAspectRatio="none">
          <path
            d="M0,120 L0,60 L50,40 L100,55 L150,30 L200,50 L250,25 L300,45 L350,35 L400,50 L450,40 L500,55 L500,120 Z"
            fill="rgba(26, 32, 44, 0.8)"
          />
          <path
            d="M0,120 L0,80 L80,65 L120,75 L180,55 L220,70 L280,50 L320,65 L380,55 L420,65 L480,60 L500,65 L500,120 Z"
            fill="rgba(26, 32, 44, 0.6)"
          />
        </svg>
      </Box>

      {/* Sun/moon circle */}
      <Box
        position="absolute"
        top="60px"
        right="60px"
        w="80px"
        h="80px"
        bg="rgba(255, 255, 255, 0.9)"
        rounded="full"
        boxShadow="0 0 40px rgba(255, 255, 255, 0.6)"
        zIndex={1}
      />

      {/* Birds silhouette */}
      <Box position="absolute" top="100px" left="80px" zIndex={2}>
        <svg width="60" height="20" viewBox="0 0 60 20">
          <path d="M5,10 Q10,5 15,10 Q20,15 25,10" stroke="rgba(26, 32, 44, 0.4)" strokeWidth="1.5" fill="none" />
          <path d="M30,12 Q35,7 40,12 Q45,17 50,12" stroke="rgba(26, 32, 44, 0.4)" strokeWidth="1.5" fill="none" />
        </svg>
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={3}>
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Romantic header */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textLight}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
              textShadow="1px 1px 2px rgba(0,0,0,0.3)"
            >
              As the sun sets on their single lives
            </Text>
          </VStack>

          {/* Couple Names with warm glow */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textLight}
              fontWeight="400"
              letterSpacing="1px"
              fontStyle="italic"
              textShadow="2px 2px 4px rgba(0,0,0,0.4)"
            >
              {firstName}
            </Text>
            <VStack spacing={1}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textWarm}
                fontWeight="300"
                letterSpacing="4px"
                textTransform="lowercase"
                fontStyle="italic"
                textShadow="1px 1px 2px rgba(0,0,0,0.3)"
              >
                &amp;
              </Text>
            </VStack>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textLight}
              fontWeight="400"
              letterSpacing="1px"
              fontStyle="italic"
              textShadow="2px 2px 4px rgba(0,0,0,0.4)"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textLight}
              fontWeight="300"
              letterSpacing="1px"
              lineHeight="1.6"
              textShadow="1px 1px 2px rgba(0,0,0,0.3)"
            >
              invite you to witness their union
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textWarm}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
              textShadow="1px 1px 2px rgba(0,0,0,0.3)"
            >
              as they become one
            </Text>
          </VStack>

          {/* Date with sunset styling */}
          {dateInfo && (
            <VStack spacing={2}>
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={textLight}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
                textShadow="2px 2px 4px rgba(0,0,0,0.4)"
              >
                {new Date(wedding.date).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </Text>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textWarm}
                fontWeight="300"
                letterSpacing="2px"
                textShadow="1px 1px 2px rgba(0,0,0,0.3)"
              >
                {weddingTime}
              </Text>
            </VStack>
          )}

          {/* Venue with mountain backdrop */}
          {wedding.venue && (
            <VStack spacing={2}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textLight}
                fontWeight="300"
                letterSpacing="1px"
                fontFamily="serif"
                fontStyle="italic"
                textShadow="2px 2px 4px rgba(0,0,0,0.4)"
              >
                {wedding.venue}
              </Text>
              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textWarm}
                  fontWeight="300"
                  textAlign="center"
                  letterSpacing="1px"
                  textShadow="1px 1px 2px rgba(0,0,0,0.3)"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={3} pt={4}>
              <Box w="2px" h="30px" bg="rgba(255,255,255,0.6)" />
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textLight}
                fontWeight="300"
                letterSpacing="3px"
                textTransform="uppercase"
                fontFamily="serif"
                textShadow="2px 2px 4px rgba(0,0,0,0.4)"
              >
                RSVP
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={textWarm}
                  fontWeight="300"
                  letterSpacing="1px"
                  textShadow="1px 1px 2px rgba(0,0,0,0.3)"
                >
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
                      textShadow="1px 1px 2px rgba(0,0,0,0.3)"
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

export default SunsetDesign;