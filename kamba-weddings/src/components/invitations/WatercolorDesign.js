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

const WatercolorDesign = ({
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
  const accentBlue = useColorModeValue("#3182ce", "#63b3ed");
  const accentPurple = useColorModeValue("#805ad5", "#b794f6");
  const accentPink = useColorModeValue("#d53f8c", "#ed64a6");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="white"
      rounded="2xl"
      border="none"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-6px)" : "translateY(0)"}
      transition="all 0.4s ease"
      _hover={{ shadow: "3xl" }}
    >
      {/* Watercolor background splashes */}
      <Box position="absolute" top="0" left="0" right="0" bottom="0" opacity={0.15}>
        <svg width="100%" height="100%" viewBox="0 0 500 700">
          {/* Large watercolor splash top left */}
          <defs>
            <radialGradient id="splash1" cx="30%" cy="20%" r="40%">
              <stop offset="0%" stopColor={accentBlue} stopOpacity="0.4" />
              <stop offset="50%" stopColor={accentPurple} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accentPink} stopOpacity="0.1" />
            </radialGradient>
            <radialGradient id="splash2" cx="70%" cy="15%" r="35%">
              <stop offset="0%" stopColor={accentPink} stopOpacity="0.4" />
              <stop offset="50%" stopColor={accentBlue} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accentPurple} stopOpacity="0.1" />
            </radialGradient>
            <radialGradient id="splash3" cx="20%" cy="80%" r="45%">
              <stop offset="0%" stopColor={accentPurple} stopOpacity="0.4" />
              <stop offset="50%" stopColor={accentPink} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accentBlue} stopOpacity="0.1" />
            </radialGradient>
            <radialGradient id="splash4" cx="80%" cy="85%" r="30%">
              <stop offset="0%" stopColor={accentBlue} stopOpacity="0.3" />
              <stop offset="50%" stopColor={accentPurple} stopOpacity="0.2" />
              <stop offset="100%" stopColor={accentPink} stopOpacity="0.1" />
            </radialGradient>
          </defs>

          {/* Organic watercolor shapes */}
          <path d="M50,50 Q150,20 200,80 T300,100 Q250,150 180,120 T50,50 Z" fill="url(#splash1)" />
          <path d="M300,30 Q400,10 450,70 T480,120 Q430,160 360,140 T300,30 Z" fill="url(#splash2)" />
          <path d="M20,500 Q120,480 180,540 T280,560 Q230,610 160,580 T20,500 Z" fill="url(#splash3)" />
          <path d="M350,550 Q420,530 470,580 T500,630 Q450,670 380,650 T350,550 Z" fill="url(#splash4)" />

          {/* Small color drops */}
          <circle cx="150" cy="200" r="15" fill={accentBlue} opacity="0.2" />
          <circle cx="350" cy="300" r="12" fill={accentPink} opacity="0.2" />
          <circle cx="100" cy="400" r="18" fill={accentPurple} opacity="0.2" />
          <circle cx="400" cy="450" r="10" fill={accentBlue} opacity="0.2" />
        </svg>
      </Box>

      {/* Floating watercolor elements */}
      <Box position="absolute" top="40px" left="40px" opacity={0.6}>
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="25" fill={accentBlue} opacity="0.3" />
          <circle cx="35" cy="35" r="15" fill={accentPurple} opacity="0.4" />
          <circle cx="45" cy="45" r="10" fill={accentPink} opacity="0.5" />
        </svg>
      </Box>

      <Box position="absolute" top="40px" right="40px" opacity={0.6}>
        <svg width="60" height="80" viewBox="0 0 60 80">
          <ellipse cx="30" cy="40" rx="20" ry="30" fill={accentPink} opacity="0.3" />
          <ellipse cx="30" cy="35" rx="12" ry="20" fill={accentBlue} opacity="0.4" />
        </svg>
      </Box>

      <Box position="absolute" bottom="40px" left="30px" opacity={0.5}>
        <svg width="90" height="70" viewBox="0 0 90 70">
          <path d="M10,35 Q30,20 50,35 T85,35 Q70,55 45,50 T10,35 Z" fill={accentPurple} opacity="0.3" />
          <circle cx="45" cy="35" r="15" fill={accentBlue} opacity="0.3" />
        </svg>
      </Box>

      <Box position="absolute" bottom="40px" right="40px" opacity={0.5}>
        <svg width="70" height="60" viewBox="0 0 70 60">
          <circle cx="35" cy="30" r="20" fill={accentPink} opacity="0.3" />
          <circle cx="30" cy="25" r="12" fill={accentPurple} opacity="0.4" />
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Watercolor header */}
          <VStack spacing={4}>
            <svg width="200" height="40" viewBox="0 0 200 40">
              <path d="M20,20 Q60,10 100,20 T180,20" stroke={accentBlue} strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />
              <path d="M30,25 Q70,15 100,25 T170,25" stroke={accentPurple} strokeWidth="2" fill="none" opacity="0.7" strokeLinecap="round" />
              <circle cx="100" cy="20" r="8" fill={accentPink} opacity="0.5" />
              <circle cx="100" cy="20" r="4" fill={accentBlue} opacity="0.7" />
            </svg>

            <Text
              fontSize={{ base: "md", md: "lg" }}
              color={textSecondary}
              fontFamily="serif"
              fontStyle="italic"
              letterSpacing="2px"
            >
              Join us as we celebrate
            </Text>
          </VStack>

          {/* Couple Names with watercolor effect */}
          <VStack spacing={5}>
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
              <Box
                position="absolute"
                bottom="-5px"
                left="20%"
                w="60%"
                h="3px"
                bg={`linear-gradient(90deg, ${accentBlue} 0%, ${accentPurple} 50%, ${accentPink} 100%)`}
                opacity={0.6}
                borderRadius="full"
              />
            </Text>

            <Box py={3}>
              <svg width="120" height="50" viewBox="0 0 120 50">
                <path d="M20,25 Q40,15 60,25 T100,25" stroke={accentBlue} strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
                <text x="60" y="32" textAnchor="middle" fontSize="20" fill={accentPurple} fontFamily="serif" fontStyle="italic">and</text>
                <circle cx="30" cy="20" r="6" fill={accentPink} opacity="0.4" />
                <circle cx="90" cy="20" r="6" fill={accentBlue} opacity="0.4" />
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
              <Box
                position="absolute"
                bottom="-5px"
                left="20%"
                w="60%"
                h="3px"
                bg={`linear-gradient(90deg, ${accentPink} 0%, ${accentBlue} 50%, ${accentPurple} 100%)`}
                opacity={0.6}
                borderRadius="full"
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
              Request the pleasure of your company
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

          <Divider
            borderWidth="2px"
            borderImage={`linear-gradient(90deg, ${accentBlue} 0%, ${accentPurple} 50%, ${accentPink} 100%) 1`}
            opacity={0.6}
          />

          {/* Date with watercolor styling */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box
                position="relative"
                p={6}
                bg="white"
                rounded="2xl"
                shadow="lg"
                border="3px solid transparent"
                backgroundClip="padding-box"
                _before={{
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: "2xl",
                  padding: "3px",
                  background: `linear-gradient(135deg, ${accentBlue} 0%, ${accentPurple} 50%, ${accentPink} 100%)`,
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "exclude",
                }}
              >
                <VStack spacing={2}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    color={accentPurple}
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
                    mt={1}
                  >
                    {weddingTime}
                  </Text>
                </VStack>
              </Box>
            </VStack>
          )}

          {/* Venue with watercolor accent */}
          {wedding.venue && (
            <VStack spacing={3}>
              <svg width="180" height="25" viewBox="0 0 180 25">
                <path d="M20,12 Q50,7 90,12 T160,12" stroke={accentBlue} strokeWidth="2" fill="none" opacity="0.6" strokeLinecap="round" />
                <path d="M30,17 Q60,12 90,17 T150,17" stroke={accentPink} strokeWidth="1.5" fill="none" opacity="0.7" strokeLinecap="round" />
                <circle cx="90" cy="12" r="6" fill={accentPurple} opacity="0.5" />
              </svg>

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
                  textAlign="center"
                  maxW="350px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          <Divider
            borderWidth="2px"
            borderImage={`linear-gradient(90deg, ${accentPink} 0%, ${accentBlue} 50%, ${accentPurple} 100%) 1`}
            opacity={0.6}
          />

          {/* RSVP Section */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="150" height="30" viewBox="0 0 150 30">
                <path d="M15,15 Q40,8 75,15 T135,15" stroke={accentBlue} strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />
                <path d="M25,20 Q50,13 75,20 T125,20" stroke={accentPurple} strokeWidth="2" fill="none" opacity="0.7" strokeLinecap="round" />
                <circle cx="75" cy="15" r="8" fill={accentPink} opacity="0.5" />
                <circle cx="75" cy="15" r="4" fill="white" opacity="0.8" />
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentPurple}
                fontWeight="400"
                letterSpacing="3px"
                fontStyle="italic"
              >
                Kindly Respond
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={textSecondary}
                  fontFamily="serif"
                  fontStyle="italic"
                >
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

          {/* Bottom watercolor decoration */}
          <Box pt={4}>
            <svg width="240" height="40" viewBox="0 0 240 40">
              <path d="M20,20 Q70,10 120,20 T220,20" stroke={accentBlue} strokeWidth="3" fill="none" opacity="0.6" strokeLinecap="round" />
              <path d="M30,25 Q80,15 120,25 T210,25" stroke={accentPurple} strokeWidth="2" fill="none" opacity="0.7" strokeLinecap="round" />
              <path d="M40,30 Q90,20 120,30 T200,30" stroke={accentPink} strokeWidth="1.5" fill="none" opacity="0.8" strokeLinecap="round" />
              <circle cx="120" cy="20" r="8" fill={accentPink} opacity="0.5" />
              <circle cx="120" cy="20" r="4" fill={accentBlue} opacity="0.7" />
              <circle cx="80" cy="15" r="4" fill={accentPurple} opacity="0.5" />
              <circle cx="160" cy="15" r="4" fill={accentPurple} opacity="0.5" />
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default WatercolorDesign;