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

const BohoDesign = ({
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
  const accentTerracotta = useColorModeValue("#c05621", "#ed8936");
  const accentSage = useColorModeValue("#68d391", "#9ae6b4");
  const accentMustard = useColorModeValue("#d69e2e", "#f6e05e");
  const accentDustyRose = useColorModeValue("#ed64a6", "#f687b3");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #fffaf0 0%, #fef7e7 100%)"
      rounded="3xl"
      border="2px solid"
      borderColor={accentSage}
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "scale(1.02)" : "scale(1)"}
      transition="all 0.3s ease"
    >
      {/* Boho macrame-inspired patterns */}
      <Box position="absolute" top="20px" left="20px" opacity={0.4}>
        <svg width="100" height="120" viewBox="0 0 100 120">
          {/* Macrame-style hanging elements */}
          <g stroke={accentTerracotta} strokeWidth="2" fill="none">
            <path d="M20,10 L20,40 M30,10 L30,45 M40,10 L40,35" />
            <path d="M20,40 Q25,50 30,45 Q35,40 40,35" />
            <path d="M15,50 Q25,60 35,50 Q45,60 55,50" />
            <circle cx="25" cy="65" r="8" stroke={accentSage} strokeWidth="1.5" />
            <circle cx="45" cy="70" r="6" stroke={accentMustard} strokeWidth="1.5" />
          </g>
          {/* Feathers */}
          <g stroke={accentDustyRose} strokeWidth="1.5" fill="none">
            <path d="M60,20 Q65,30 60,40 Q55,35 60,20" />
            <path d="M65,25 Q70,35 65,45 Q60,40 65,25" />
            <path d="M58,22 L62,22 M57,25 L63,25 M58,28 L62,28" opacity="0.6" />
            <path d="M63,27 L67,27 M62,30 L68,30 M63,33 L67,33" opacity="0.6" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" top="20px" right="20px" opacity={0.4}>
        <svg width="100" height="120" viewBox="0 0 100 120">
          {/* Dreamcatcher elements */}
          <circle cx="50" cy="40" r="25" stroke={accentSage} strokeWidth="2" fill="none" />
          <circle cx="50" cy="40" r="15" stroke={accentTerracotta} strokeWidth="1.5" fill="none" />
          <circle cx="50" cy="40" r="8" stroke={accentMustard} strokeWidth="1" fill="none" />
          {/* Web pattern */}
          <g stroke={accentSage} strokeWidth="1" opacity="0.6">
            <path d="M35,25 L65,55 M65,25 L35,55 M50,15 L50,65 M25,40 L75,40" />
          </g>
          {/* Hanging beads */}
          <g fill={accentDustyRose}>
            <circle cx="45" cy="75" r="3" />
            <circle cx="50" cy="80" r="2.5" />
            <circle cx="55" cy="75" r="3" />
          </g>
          <g stroke={accentTerracotta} strokeWidth="1.5" fill="none">
            <path d="M45,65 L45,72 M50,65 L50,77 M55,65 L55,72" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" left="30px" opacity={0.3}>
        <svg width="120" height="80" viewBox="0 0 120 80">
          {/* Desert plants and cacti */}
          <g stroke={accentSage} strokeWidth="2" fill="none">
            <path d="M20,60 L20,30 Q15,25 20,20 Q25,25 20,30" />
            <path d="M15,45 Q10,40 15,35 M25,45 Q30,40 25,35" />
          </g>
          <g stroke={accentTerracotta} strokeWidth="2" fill="none">
            <path d="M50,60 L50,25 M45,40 Q40,35 45,30 M55,40 Q60,35 55,30" />
            <path d="M50,25 Q45,20 50,15 Q55,20 50,25" />
          </g>
          <g stroke={accentMustard} strokeWidth="1.5" fill="none">
            <path d="M80,60 Q85,50 90,60 Q95,50 100,60" />
            <circle cx="85" cy="45" r="4" />
            <circle cx="95" cy="45" r="3" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" right="30px" opacity={0.3}>
        <svg width="100" height="80" viewBox="0 0 100 80">
          {/* Pampas grass */}
          <g stroke={accentDustyRose} strokeWidth="1.5" fill="none">
            <path d="M20,60 Q15,45 20,30 Q25,35 20,50" />
            <path d="M30,60 Q25,40 30,25 Q35,30 30,45" />
            <path d="M40,60 Q35,45 40,30 Q45,35 40,50" />
          </g>
          <g fill={accentSage} opacity="0.6">
            <ellipse cx="20" rx="8" ry="15" cy="35" />
            <ellipse cx="30" rx="6" ry="12" cy="30" />
            <ellipse cx="40" rx="7" ry="14" cy="35" />
          </g>
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Boho header with mandala element */}
          <VStack spacing={4}>
            <svg width="180" height="50" viewBox="0 0 180 50">
              {/* Mandala-inspired design */}
              <circle cx="90" cy="25" r="20" stroke={accentSage} strokeWidth="1.5" fill="none" />
              <circle cx="90" cy="25" r="12" stroke={accentTerracotta} strokeWidth="1" fill="none" />
              <circle cx="90" cy="25" r="6" stroke={accentMustard} strokeWidth="1" fill="none" />
              <g stroke={accentDustyRose} strokeWidth="1" opacity="0.7">
                <path d="M70,25 L110,25 M90,5 L90,45 M76,11 L104,39 M104,11 L76,39" />
              </g>
              {/* Side flourishes */}
              <g stroke={accentSage} strokeWidth="1.5" fill="none">
                <path d="M30,25 Q50,15 60,25 Q50,35 30,25" />
                <path d="M120,25 Q130,15 150,25 Q130,35 120,25" />
              </g>
            </svg>

            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="3px"
              textTransform="lowercase"
            >
              love · laughter · ever after
            </Text>
          </VStack>

          {/* Couple Names in boho style */}
          <VStack spacing={5}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              letterSpacing="1px"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
              <Box
                position="absolute"
                bottom="-8px"
                left="30%"
                w="40%"
                h="1px"
                bg={accentTerracotta}
                opacity={0.6}
              />
            </Text>

            <Box py={3}>
              <svg width="140" height="60" viewBox="0 0 140 60">
                {/* Boho ampersand with decorative elements */}
                <text x="70" y="35" textAnchor="middle" fontSize="28" fill={accentSage} fontFamily="serif" fontStyle="italic">&amp;</text>
                <g stroke={accentTerracotta} strokeWidth="1" fill="none">
                  <path d="M30,30 Q50,20 60,30" />
                  <path d="M80,30 Q90,20 110,30" />
                </g>
                <circle cx="40" cy="25" r="4" fill={accentMustard} opacity="0.6" />
                <circle cx="100" cy="25" r="4" fill={accentDustyRose} opacity="0.6" />
                <g stroke={accentSage} strokeWidth="1" fill="none" opacity="0.7">
                  <path d="M25,35 Q35,40 45,35" />
                  <path d="M95,35 Q105,40 115,35" />
                </g>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="300"
              letterSpacing="1px"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
              <Box
                position="absolute"
                bottom="-8px"
                left="30%"
                w="40%"
                h="1px"
                bg={accentTerracotta}
                opacity={0.6}
              />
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
              invite you to celebrate their bohemian
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              lineHeight="1.6"
            >
              love story under the stars
            </Text>
          </VStack>

          <Divider borderColor={accentSage} opacity={0.5} />

          {/* Date with boho styling */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box
                position="relative"
                p={6}
                bg="rgba(255,255,255,0.8)"
                rounded="2xl"
                border="2px solid"
                borderColor={accentSage}
                backdropFilter="blur(10px)"
              >
                <VStack spacing={2}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    color={accentTerracotta}
                    fontFamily="serif"
                    fontWeight="400"
                    letterSpacing="2px"
                    textTransform="lowercase"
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
                    fontStyle="italic"
                    mt={1}
                  >
                    {weddingTime}
                  </Text>
                </VStack>

                {/* Decorative corners */}
                <Box position="absolute" top="2px" left="2px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M2,2 Q10,6 18,2 Q14,10 18,18 Q10,14 2,18 Q6,10 2,2 Z"
                          stroke={accentMustard} strokeWidth="1" fill="none" />
                  </svg>
                </Box>
                <Box position="absolute" top="2px" right="2px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M2,2 Q10,6 18,2 Q14,10 18,18 Q10,14 2,18 Q6,10 2,2 Z"
                          stroke={accentMustard} strokeWidth="1" fill="none" />
                  </svg>
                </Box>
                <Box position="absolute" bottom="2px" left="2px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M2,2 Q10,6 18,2 Q14,10 18,18 Q10,14 2,18 Q6,10 2,2 Z"
                          stroke={accentMustard} strokeWidth="1" fill="none" />
                  </svg>
                </Box>
                <Box position="absolute" bottom="2px" right="2px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M2,2 Q10,6 18,2 Q14,10 18,18 Q10,14 2,18 Q6,10 2,2 Z"
                          stroke={accentMustard} strokeWidth="1" fill="none" />
                  </svg>
                </Box>
              </Box>
            </VStack>
          )}

          {/* Venue with boho elements */}
          {wedding.venue && (
            <VStack spacing={3}>
              <svg width="200" height="30" viewBox="0 0 200 30">
                <g stroke={accentSage} strokeWidth="1.5" fill="none">
                  <path d="M20,15 Q60,8 100,15 T180,15" />
                  <path d="M30,20 Q70,13 100,20 T170,20" />
                </g>
                <circle cx="100" cy="15" r="8" stroke={accentTerracotta} strokeWidth="1.5" fill="none" />
                <circle cx="100" cy="15" r="4" fill={accentMustard} opacity="0.6" />
                <circle cx="70" cy="10" r="3" fill={accentDustyRose} opacity="0.5" />
                <circle cx="130" cy="10" r="3" fill={accentDustyRose} opacity="0.5" />
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontFamily="serif"
                fontWeight="400"
                letterSpacing="1px"
                textTransform="lowercase"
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

          <Divider borderColor={accentSage} opacity={0.5} />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="160" height="40" viewBox="0 0 160 40">
                <circle cx="80" cy="20" r="15" stroke={accentTerracotta} strokeWidth="1.5" fill="none" />
                <circle cx="80" cy="20" r="8" stroke={accentSage} strokeWidth="1" fill="none" />
                <g stroke={accentMustard} strokeWidth="1" opacity="0.7">
                  <path d="M65,20 L95,20 M80,5 L80,35 M70,10 L90,30 M90,10 L70,30" />
                </g>
                <g stroke={accentDustyRose} strokeWidth="1.5" fill="none">
                  <path d="M40,20 Q60,12 70,20" />
                  <path d="M90,20 Q100,12 120,20" />
                </g>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentTerracotta}
                fontWeight="400"
                letterSpacing="2px"
                fontStyle="italic"
                textTransform="lowercase"
              >
                please respond
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={textSecondary}
                  fontFamily="serif"
                  fontStyle="italic"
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

          {/* Bottom boho decoration */}
          <Box pt={4}>
            <svg width="260" height="40" viewBox="0 0 260 40">
              <g stroke={accentSage} strokeWidth="1.5" fill="none">
                <path d="M30,20 Q80,12 130,20 T230,20" />
                <path d="M40,25 Q90,17 130,25 T220,25" />
              </g>
              <circle cx="130" cy="20" r="10" stroke={accentTerracotta} strokeWidth="1.5" fill="none" />
              <circle cx="130" cy="20" r="5" fill={accentMustard} opacity="0.6" />
              <circle cx="90" cy="15" r="4" fill={accentDustyRose} opacity="0.5" />
              <circle cx="170" cy="15" r="4" fill={accentDustyRose} opacity="0.5" />
              <circle cx="60" cy="22" r="3" fill={accentSage} opacity="0.6" />
              <circle cx="200" cy="22" r="3" fill={accentSage} opacity="0.6" />
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default BohoDesign;