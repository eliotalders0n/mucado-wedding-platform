import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  Divider,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const VintageDesign = ({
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
  const accentBrown = useColorModeValue("#8b4513", "#cd853f");
  const accentCream = useColorModeValue("#f7fafc", "#f7fafc");
  const accentGold = useColorModeValue("#b7791f", "#d69e2e");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #faf5f0 0%, #f4ede5 100%)"
      rounded="lg"
      border="3px solid"
      borderColor={accentBrown}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.01)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Vintage paper texture overlay */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        opacity={0.1}
        backgroundImage="radial-gradient(circle at 2px 2px, rgba(139,69,19,0.15) 1px, transparent 0)"
        backgroundSize="20px 20px"
      />

      {/* Ornate vintage border */}
      <Box position="absolute" top="20px" left="20px" right="20px" bottom="20px"
           border="2px solid" borderColor={accentBrown} rounded="md" opacity={0.3} />
      <Box position="absolute" top="25px" left="25px" right="25px" bottom="25px"
           border="1px solid" borderColor={accentGold} rounded="md" opacity={0.5} />

      {/* Vintage corner ornaments */}
      <Box position="absolute" top="30px" left="30px">
        <svg width="60" height="60" viewBox="0 0 60 60">
          <path d="M10,10 Q30,5 50,10 Q55,30 50,50 Q30,55 10,50 Q5,30 10,10 Z"
                stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M15,15 Q30,12 45,15 Q48,30 45,45 Q30,48 15,45 Q12,30 15,15 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
          <circle cx="30" cy="30" r="8" stroke={accentBrown} strokeWidth="1" fill="none" opacity="0.5"/>
          <circle cx="30" cy="30" r="4" fill={accentGold} opacity="0.4"/>
        </svg>
      </Box>

      <Box position="absolute" top="30px" right="30px">
        <svg width="60" height="60" viewBox="0 0 60 60">
          <path d="M10,10 Q30,5 50,10 Q55,30 50,50 Q30,55 10,50 Q5,30 10,10 Z"
                stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M15,15 Q30,12 45,15 Q48,30 45,45 Q30,48 15,45 Q12,30 15,15 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
          <circle cx="30" cy="30" r="8" stroke={accentBrown} strokeWidth="1" fill="none" opacity="0.5"/>
          <circle cx="30" cy="30" r="4" fill={accentGold} opacity="0.4"/>
        </svg>
      </Box>

      <Box position="absolute" bottom="30px" left="30px">
        <svg width="60" height="60" viewBox="0 0 60 60">
          <path d="M10,10 Q30,5 50,10 Q55,30 50,50 Q30,55 10,50 Q5,30 10,10 Z"
                stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M15,15 Q30,12 45,15 Q48,30 45,45 Q30,48 15,45 Q12,30 15,15 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
          <circle cx="30" cy="30" r="8" stroke={accentBrown} strokeWidth="1" fill="none" opacity="0.5"/>
          <circle cx="30" cy="30" r="4" fill={accentGold} opacity="0.4"/>
        </svg>
      </Box>

      <Box position="absolute" bottom="30px" right="30px">
        <svg width="60" height="60" viewBox="0 0 60 60">
          <path d="M10,10 Q30,5 50,10 Q55,30 50,50 Q30,55 10,50 Q5,30 10,10 Z"
                stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.6"/>
          <path d="M15,15 Q30,12 45,15 Q48,30 45,45 Q30,48 15,45 Q12,30 15,15 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
          <circle cx="30" cy="30" r="8" stroke={accentBrown} strokeWidth="1" fill="none" opacity="0.5"/>
          <circle cx="30" cy="30" r="4" fill={accentGold} opacity="0.4"/>
        </svg>
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Vintage header ornament */}
          <VStack spacing={4}>
            <svg width="200" height="30" viewBox="0 0 200 30">
              <path d="M20,15 Q50,8 100,15 T180,15" stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.7"/>
              <path d="M30,20 Q60,13 100,20 T170,20" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.8"/>
              <circle cx="100" cy="15" r="8" stroke={accentBrown} strokeWidth="2" fill={accentCream} opacity="0.8"/>
              <circle cx="100" cy="15" r="4" fill={accentGold} opacity="0.6"/>
              <circle cx="60" cy="12" r="3" fill={accentBrown} opacity="0.5"/>
              <circle cx="140" cy="12" r="3" fill={accentBrown} opacity="0.5"/>
            </svg>

            <Text
              fontSize={{ base: "sm", md: "md" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="3px"
              textTransform="uppercase"
            >
              Est. {dateInfo?.year || "2024"}
            </Text>
          </VStack>

          {/* Traditional script header */}
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={textSecondary}
            fontFamily="serif"
            fontStyle="italic"
            letterSpacing="2px"
            lineHeight="1.6"
          >
            The honor of your presence is requested
          </Text>
          <Text
            fontSize={{ base: "lg", md: "xl" }}
            color={textSecondary}
            fontFamily="serif"
            fontStyle="italic"
            letterSpacing="2px"
            lineHeight="1.6"
          >
            at the marriage celebration of
          </Text>

          {/* Couple Names in vintage style */}
          <VStack spacing={5}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              letterSpacing="2px"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
              <Box
                position="absolute"
                bottom="-8px"
                left="50%"
                transform="translateX(-50%)"
                w="80%"
                h="2px"
                bg={accentGold}
                opacity={0.6}
              />
            </Text>

            <Box py={3}>
              <svg width="100" height="50" viewBox="0 0 100 50">
                <path d="M20,25 Q35,15 50,25 T80,25" stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.7"/>
                <text x="50" y="30" textAnchor="middle" fontSize="28" fill={accentGold} fontFamily="serif" fontStyle="italic">and</text>
                <circle cx="25" cy="20" r="4" fill={accentBrown} opacity="0.4"/>
                <circle cx="75" cy="20" r="4" fill={accentBrown} opacity="0.4"/>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              letterSpacing="2px"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
              <Box
                position="absolute"
                bottom="-8px"
                left="50%"
                transform="translateX(-50%)"
                w="80%"
                h="2px"
                bg={accentGold}
                opacity={0.6}
              />
            </Text>
          </VStack>

          <Divider borderColor={accentBrown} opacity={0.5} borderWidth="1px" />

          {/* Date in vintage style */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box
                bg={accentCream}
                border="2px solid"
                borderColor={accentBrown}
                rounded="lg"
                p={6}
                position="relative"
              >
                <Box
                  position="absolute"
                  top="-2px"
                  left="-2px"
                  right="-2px"
                  bottom="-2px"
                  border="1px solid"
                  borderColor={accentGold}
                  rounded="lg"
                />
                <VStack spacing={2}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    color={accentBrown}
                    fontFamily="serif"
                    fontWeight="600"
                    letterSpacing="3px"
                    textTransform="uppercase"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color={textSecondary}
                    fontFamily="serif"
                    letterSpacing="2px"
                  >
                    The {dateInfo.day} Day of {dateInfo.month}
                  </Text>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    color={textSecondary}
                    fontFamily="serif"
                    letterSpacing="2px"
                  >
                    In the Year {dateInfo.year}
                  </Text>
                  <Text
                    fontSize={{ base: "md", md: "lg" }}
                    color={accentBrown}
                    fontFamily="serif"
                    fontStyle="italic"
                    mt={2}
                  >
                    at {weddingTime}
                  </Text>
                </VStack>
              </Box>
            </VStack>
          )}

          {/* Venue with vintage styling */}
          {wedding.venue && (
            <VStack spacing={3}>
              <svg width="150" height="20" viewBox="0 0 150 20">
                <path d="M10,10 Q40,5 75,10 T140,10" stroke={accentGold} strokeWidth="1.5" fill="none" opacity="0.8"/>
                <circle cx="75" cy="10" r="5" stroke={accentBrown} strokeWidth="1" fill={accentCream} opacity="0.8"/>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontFamily="serif"
                fontWeight="500"
                letterSpacing="2px"
                textTransform="uppercase"
              >
                {wedding.venue}
              </Text>

              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontFamily="serif"
                  fontStyle="italic"
                  textAlign="center"
                  maxW="350px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          <Divider borderColor={accentBrown} opacity={0.5} borderWidth="1px" />

          {/* RSVP in vintage style */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="180" height="25" viewBox="0 0 180 25">
                <path d="M20,12 Q50,7 90,12 T160,12" stroke={accentBrown} strokeWidth="1.5" fill="none" opacity="0.7"/>
                <path d="M30,17 Q60,12 90,17 T150,17" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.8"/>
                <circle cx="90" cy="12" r="6" stroke={accentBrown} strokeWidth="1" fill={accentCream} opacity="0.8"/>
                <circle cx="90" cy="12" r="3" fill={accentGold} opacity="0.6"/>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentBrown}
                fontWeight="500"
                letterSpacing="4px"
                textTransform="uppercase"
              >
                Répondez S'il Vous Plaît
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={textSecondary}
                  fontFamily="serif"
                  fontStyle="italic"
                >
                  Kindly respond on or before{" "}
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

          {/* Bottom vintage ornament */}
          <Box pt={4}>
            <svg width="220" height="30" viewBox="0 0 220 30">
              <path d="M20,15 Q60,8 110,15 T200,15" stroke={accentBrown} strokeWidth="2" fill="none" opacity="0.7"/>
              <path d="M30,20 Q70,13 110,20 T190,20" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.8"/>
              <circle cx="110" cy="15" r="8" stroke={accentBrown} strokeWidth="2" fill={accentCream} opacity="0.8"/>
              <circle cx="110" cy="15" r="4" fill={accentGold} opacity="0.6"/>
              <circle cx="70" cy="12" r="3" fill={accentBrown} opacity="0.5"/>
              <circle cx="150" cy="12" r="3" fill={accentBrown} opacity="0.5"/>
              <circle cx="50" cy="18" r="2" fill={accentGold} opacity="0.6"/>
              <circle cx="170" cy="18" r="2" fill={accentGold} opacity="0.6"/>
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default VintageDesign;