import {
  Box,
  Text,
  VStack,
  Card,
  CardBody,
  useColorModeValue,
} from "@chakra-ui/react";
import { useState } from "react";

const TropicalDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const textDark = useColorModeValue("#1a202c", "#e2e8f0");
  const textCoral = useColorModeValue("#ff7875", "#fbb6ce");
  const textTurquoise = useColorModeValue("#4fd1c7", "#81e6d9");
  const leafGreen = useColorModeValue("#38a169", "#68d391");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #e6fffa 0%, #f0fff4 25%, #fef5e7 50%, #fed7d7 75%, #e6fffa 100%)"
      rounded="3xl"
      border="2px solid"
      borderColor="teal.200"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Tropical foliage decorations */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" opacity={0.15} zIndex={0}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Large tropical leaf - left top */}
          <g transform="translate(50, 80)">
            <path
              d="M0,0 Q-20,20 -15,50 Q-10,80 0,100 Q10,80 15,50 Q20,20 0,0"
              fill={leafGreen}
              opacity="0.6"
            />
            <line x1="0" y1="0" x2="0" y2="100" stroke={leafGreen} strokeWidth="2" />
            <line x1="0" y1="20" x2="-12" y2="30" stroke={leafGreen} strokeWidth="1" />
            <line x1="0" y1="40" x2="12" y2="50" stroke={leafGreen} strokeWidth="1" />
            <line x1="0" y1="60" x2="-8" y2="70" stroke={leafGreen} strokeWidth="1" />
            <line x1="0" y1="80" x2="8" y2="90" stroke={leafGreen} strokeWidth="1" />
          </g>

          {/* Monstera leaf - right side */}
          <g transform="translate(400, 150)">
            <path
              d="M0,0 Q-30,10 -40,40 Q-30,70 0,80 Q30,70 40,40 Q30,10 0,0"
              fill={leafGreen}
              opacity="0.5"
            />
            {/* Monstera holes */}
            <ellipse cx="-15" cy="25" rx="8" ry="12" fill="white" opacity="0.8" />
            <ellipse cx="0" cy="40" rx="6" ry="10" fill="white" opacity="0.8" />
            <ellipse cx="15" cy="55" rx="8" ry="12" fill="white" opacity="0.8" />
          </g>

          {/* Palm fronds - bottom */}
          <g transform="translate(100, 550)">
            <path d="M0,0 Q50,-20 100,0 Q80,10 50,5 Q20,10 0,0" fill={leafGreen} opacity="0.4" />
            <path d="M0,0 Q50,20 100,0 Q80,-10 50,-5 Q20,-10 0,0" fill={leafGreen} opacity="0.4" />
            <path d="M200,0 Q250,-20 300,0 Q280,10 250,5 Q220,10 200,0" fill={leafGreen} opacity="0.4" />
            <path d="M200,0 Q250,20 300,0 Q280,-10 250,-5 Q220,-10 200,0" fill={leafGreen} opacity="0.4" />
          </g>

          {/* Tropical flowers */}
          <g transform="translate(350, 100)">
            {/* Hibiscus flower */}
            <circle cx="0" cy="0" r="20" fill={textCoral} opacity="0.6" />
            <path d="M0,-15 Q-10,-5 0,5 Q10,-5 0,-15" fill={textCoral} opacity="0.8" />
            <path d="M-15,0 Q-5,-10 5,0 Q-5,10 -15,0" fill={textCoral} opacity="0.8" />
            <path d="M15,0 Q5,-10 -5,0 Q5,10 15,0" fill={textCoral} opacity="0.8" />
            <path d="M0,15 Q-10,5 0,-5 Q10,5 0,15" fill={textCoral} opacity="0.8" />
            <circle cx="0" cy="0" r="3" fill="#ffeb3b" />
          </g>

          <g transform="translate(80, 450)">
            {/* Bird of paradise */}
            <path d="M0,0 Q15,-10 30,0 Q15,10 0,0" fill="#ff9800" opacity="0.7" />
            <path d="M30,0 Q40,-5 45,5 Q35,10 30,0" fill={textCoral} opacity="0.7" />
            <path d="M45,5 Q50,0 55,10" stroke="#2196f3" strokeWidth="3" fill="none" opacity="0.7" />
          </g>
        </svg>
      </Box>

      <CardBody p={{ base: 10, md: 12 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 8, md: 10 }} textAlign="center">
          {/* Tropical header */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textTurquoise}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
            >
              Escape to paradise with us
            </Text>
          </VStack>

          {/* Couple Names with tropical vibes */}
          <VStack spacing={4}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textCoral}
              fontWeight="400"
              letterSpacing="1px"
              fontStyle="italic"
            >
              {firstName}
            </Text>
            <VStack spacing={2}>
              {/* Tropical divider */}
              <Box position="relative">
                <svg width="120" height="40" viewBox="0 0 120 40">
                  <line x1="0" y1="20" x2="35" y2="20" stroke={textTurquoise} strokeWidth="2" opacity="0.7" />
                  <line x1="85" y1="20" x2="120" y2="20" stroke={textTurquoise} strokeWidth="2" opacity="0.7" />
                  <g transform="translate(60, 20)">
                    {/* Palm tree */}
                    <line x1="0" y1="10" x2="0" y2="-10" stroke="#8b4513" strokeWidth="2" />
                    <path d="M0,-10 Q-8,-15 -12,-8 Q-6,-12 0,-10" fill={leafGreen} opacity="0.8" />
                    <path d="M0,-10 Q8,-15 12,-8 Q6,-12 0,-10" fill={leafGreen} opacity="0.8" />
                    <path d="M0,-10 Q-2,-18 2,-16 Q-2,-14 0,-10" fill={leafGreen} opacity="0.8" />
                    <circle cx="0" cy="5" r="2" fill={textCoral} opacity="0.6" />
                  </g>
                </svg>
              </Box>
            </VStack>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textCoral}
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
              invite you to celebrate their love
            </Text>
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textTurquoise}
              fontWeight="300"
              letterSpacing="2px"
              textTransform="uppercase"
            >
              in a tropical paradise
            </Text>
          </VStack>

          {/* Date with island styling */}
          {dateInfo && (
            <VStack spacing={3}>
              <Box w="60px" h="3px" bg={textCoral} opacity={0.7} borderRadius="full" />
              <Text
                fontSize={{ base: "2xl", md: "3xl" }}
                color={textDark}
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
                color={textTurquoise}
                fontWeight="300"
                letterSpacing="2px"
              >
                {weddingTime}
              </Text>
              <Box w="60px" h="3px" bg={textCoral} opacity={0.7} borderRadius="full" />
            </VStack>
          )}

          {/* Venue with beach theme */}
          {wedding.venue && (
            <VStack spacing={3}>
              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textDark}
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
                  color={textTurquoise}
                  fontWeight="300"
                  textAlign="center"
                  letterSpacing="1px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          {/* RSVP Section with tropical elements */}
          {showRSVP && (
            <VStack spacing={4} pt={6}>
              <Box position="relative">
                <svg width="140" height="30" viewBox="0 0 140 30">
                  <line x1="0" y1="15" x2="45" y2="15" stroke={textCoral} strokeWidth="2" opacity="0.7" />
                  <line x1="95" y1="15" x2="140" y2="15" stroke={textCoral} strokeWidth="2" opacity="0.7" />
                  <g transform="translate(70, 15)">
                    {/* Tropical flower */}
                    <circle r="8" fill={textCoral} opacity="0.6" />
                    <path d="M0,-6 Q-4,-2 0,2 Q4,-2 0,-6" fill={textCoral} opacity="0.8" />
                    <path d="M-6,0 Q-2,-4 2,0 Q-2,4 -6,0" fill={textCoral} opacity="0.8" />
                    <path d="M6,0 Q2,-4 -2,0 Q2,4 6,0" fill={textCoral} opacity="0.8" />
                    <path d="M0,6 Q-4,2 0,-2 Q4,2 0,6" fill={textCoral} opacity="0.8" />
                    <circle r="2" fill="#ffeb3b" />
                  </g>
                  <text x="70" y="22" textAnchor="middle" fontSize="8" fill={textDark} letterSpacing="1px">RSVP</text>
                </svg>
              </Box>

              {wedding.rsvpDate && (
                <Text fontSize="md" color={textTurquoise} fontWeight="300" letterSpacing="1px">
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

export default TropicalDesign;