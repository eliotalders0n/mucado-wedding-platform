import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const ModernDesign = ({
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
  const accentGreen = useColorModeValue("#38a169", "#68d391");
  const accentGold = useColorModeValue("#d4af37", "#f7dd43");

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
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

      <CardBody p={{ base: 5, md: 6 }} position="relative">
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
};

export default ModernDesign;