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

const ElegantDesign = ({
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
  const accentGold = useColorModeValue("#d4af37", "#f7dd43");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #fdfbf7 0%, #f8f6f3 100%)"
      rounded="lg"
      border="3px solid"
      borderColor={accentGold}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-2px)" : "translateY(0)"}
      transition="all 0.3s ease"
    >
      {/* Ornate border design */}
      <Box position="absolute" top="10px" left="10px" right="10px" bottom="10px"
           border="1px solid" borderColor={accentGold} rounded="md" opacity={0.3} />

      {/* Corner decorative elements */}
      <Box position="absolute" top="20px" left="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" top="20px" right="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" bottom="20px" left="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>
      <Box position="absolute" bottom="20px" right="20px">
        <svg width="40" height="40" viewBox="0 0 40 40">
          <path d="M5,5 Q20,5 35,5 Q35,20 35,35 Q20,35 5,35 Q5,20 5,5 Z"
                stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
          <circle cx="20" cy="20" r="8" stroke={accentGold} strokeWidth="1" fill="none" opacity="0.4"/>
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 5, md: 7 }} textAlign="center">
          {/* Ornate header */}
          <VStack spacing={3}>
            <svg width="100" height="20" viewBox="0 0 100 20">
              <path d="M10,10 Q25,5 40,10 T70,10 Q85,5 90,10"
                    stroke={accentGold} strokeWidth="2" fill="none"/>
              <path d="M15,15 Q30,10 45,15 T75,15"
                    stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
            </svg>

            <Text
              fontSize={{ base: "sm", md: "md" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="2px"
            >
              Together with their families
            </Text>
          </VStack>

          {/* Couple Names with elegant styling */}
          <VStack spacing={3}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
              <Box position="absolute" bottom="-5px" left="50%" transform="translateX(-50%)"
                   w="80%" h="1px" bg={accentGold} opacity={0.5} />
            </Text>

            <Box py={2}>
              <svg width="60" height="30" viewBox="0 0 60 30">
                <text x="30" y="20" textAnchor="middle" fontSize="24"
                      fill={accentGold} fontFamily="serif" fontStyle="italic">&amp;</text>
                <path d="M5,15 Q15,10 25,15 T45,15 Q55,10 55,15"
                      stroke={accentGold} strokeWidth="1" fill="none" opacity="0.6"/>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              fontStyle="italic"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
              <Box position="absolute" bottom="-5px" left="50%" transform="translateX(-50%)"
                   w="80%" h="1px" bg={accentGold} opacity={0.5} />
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
              Request the honor of your presence
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              lineHeight="1.6"
            >
              at their wedding celebration
            </Text>
          </VStack>

          <Divider borderColor={accentGold} opacity={0.4} />

          {/* Date with ornate styling */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={accentGold}
                  fontFamily="serif"
                  fontWeight="600"
                  letterSpacing="3px"
                >
                  {dateInfo.dayOfWeek}
                </Text>
                <Text
                  fontSize={{ base: "lg", md: "xl" }}
                  color={textSecondary}
                  fontFamily="serif"
                  letterSpacing="2px"
                >
                  {dateInfo.month} {dateInfo.day}, {dateInfo.year}
                </Text>
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontFamily="serif"
                  letterSpacing="1px"
                  mt={2}
                >
                  at {weddingTime}
                </Text>
              </Box>
            </VStack>
          )}

          {/* Venue with elegant presentation */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Box textAlign="center">
                <Text
                  fontSize={{ base: "xl", md: "2xl" }}
                  color={textPrimary}
                  fontFamily="serif"
                  fontWeight="500"
                  letterSpacing="2px"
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

          <Divider borderColor={accentGold} opacity={0.4} />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="80" height="15" viewBox="0 0 80 15">
                <path d="M5,7 Q20,3 35,7 T65,7 Q75,3 75,7"
                      stroke={accentGold} strokeWidth="1.5" fill="none"/>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentGold}
                fontWeight="500"
                letterSpacing="3px"
              >
                R.S.V.P.
              </Text>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textSecondary} fontFamily="serif">
                  Kindly respond by{" "}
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

          {/* Bottom ornate decoration */}
          <Box pt={4}>
            <svg width="120" height="25" viewBox="0 0 120 25">
              <path d="M10,12 Q30,8 50,12 T90,12 Q110,8 110,12"
                    stroke={accentGold} strokeWidth="1.5" fill="none"/>
              <path d="M15,17 Q35,13 55,17 T95,17"
                    stroke={accentGold} strokeWidth="1" fill="none" opacity="0.7"/>
              <circle cx="60" cy="12" r="3" fill={accentGold} opacity="0.6"/>
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default ElegantDesign;