import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const MarbleDesign = ({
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
  const roseGold = useColorModeValue("#e8b4b8", "#f7c6cb");
  const darkRoseGold = useColorModeValue("#d4af37", "#f7dd43");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #f8f9fa 0%, #ffffff 50%, #f1f3f4 100%)"
      rounded="2xl"
      border="1px solid"
      borderColor="gray.200"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Marble texture overlay */}
      <Box
        position="absolute"
        top="0"
        left="0"
        right="0"
        bottom="0"
        opacity="0.1"
        bgImage="radial-gradient(circle at 30% 20%, #e2e8f0 0%, transparent 50%),
                 radial-gradient(circle at 70% 80%, #cbd5e0 0%, transparent 50%),
                 linear-gradient(45deg, transparent 30%, #f7fafc 30%, #f7fafc 70%, transparent 70%)"
      />

      {/* Rose gold foil accents */}
      <Box position="absolute" top="20px" left="20px" right="20px">
        <Box h="2px" bg={darkRoseGold} opacity="0.8" />
      </Box>
      <Box position="absolute" bottom="20px" left="20px" right="20px">
        <Box h="2px" bg={darkRoseGold} opacity="0.8" />
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 8, md: 10 }} textAlign="center">
          {/* Elegant script header */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              fontFamily="serif"
              color={roseGold}
              fontWeight="400"
              letterSpacing="3px"
              textTransform="uppercase"
            >
              Together with their families
            </Text>
          </VStack>

          {/* Couple Names in luxury style */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "3xl", md: "4xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              letterSpacing="2px"
              fontStyle="italic"
            >
              {firstName}
            </Text>
            <VStack spacing={1}>
              <Box w="20px" h="20px" transform="rotate(45deg)" bg={darkRoseGold} opacity="0.7" />
              <Text
                fontSize={{ base: "md", md: "lg" }}
                color={textSecondary}
                fontWeight="300"
                letterSpacing="4px"
                textTransform="uppercase"
              >
                and
              </Text>
              <Box w="20px" h="20px" transform="rotate(45deg)" bg={darkRoseGold} opacity="0.7" />
            </VStack>
            <Text
              fontSize={{ base: "3xl", md: "4xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              letterSpacing="2px"
              fontStyle="italic"
            >
              {secondName}
            </Text>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontWeight="300"
              letterSpacing="2px"
              lineHeight="1.8"
              textTransform="uppercase"
            >
              Request the honor of your presence
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              fontWeight="300"
              letterSpacing="1px"
              textTransform="uppercase"
            >
              at their wedding celebration
            </Text>
          </VStack>

          {/* Date with marble accent */}
          {dateInfo && (
            <VStack spacing={3}>
              <Box w="80px" h="1px" bg={darkRoseGold} />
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
              <Box w="80px" h="1px" bg={darkRoseGold} />
            </VStack>
          )}

          {/* Venue with elegant styling */}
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
                  color={textSecondary}
                  fontWeight="300"
                  textAlign="center"
                  letterSpacing="1px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section with marble styling */}
          {showRSVP && (
            <VStack spacing={4} pt={6}>
              <Box w="100px" h="1px" bg={darkRoseGold} />
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                color={textPrimary}
                fontWeight="300"
                letterSpacing="3px"
                textTransform="uppercase"
                fontFamily="serif"
              >
                RSVP
              </Text>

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
    </Card>
  );
};

export default MarbleDesign;