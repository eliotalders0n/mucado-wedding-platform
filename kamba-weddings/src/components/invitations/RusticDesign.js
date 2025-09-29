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

const RusticDesign = ({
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
  const accentForest = useColorModeValue("#2f855a", "#68d391");
  const accentCream = useColorModeValue("#faf5f0", "#f7fafc");

  return (
    <Card
      maxW="500px"
      mx="auto"
      shadow="2xl"
      bg="linear-gradient(135deg, #f7f3e9 0%, #f0e8d6 100%)"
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
      {/* Wood grain texture overlay */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        opacity={0.1}
        backgroundImage="repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(139,69,19,0.1) 2px, rgba(139,69,19,0.1) 4px)"
      />

      {/* Rustic wood corner decorations */}
      <Box position="absolute" top="20px" left="20px" opacity={0.6}>
        <svg width="80" height="80" viewBox="0 0 80 80">
          {/* Wood planks */}
          <g stroke={accentBrown} strokeWidth="2" fill="none">
            <rect x="10" y="10" width="60" height="8" fill={accentBrown} opacity="0.2" />
            <rect x="10" y="22" width="60" height="8" fill={accentBrown} opacity="0.3" />
            <rect x="10" y="34" width="60" height="8" fill={accentBrown} opacity="0.2" />
          </g>
          {/* Wood grain lines */}
          <g stroke={accentBrown} strokeWidth="1" opacity="0.5">
            <path d="M15,14 Q25,16 35,14 T55,14 Q65,16 68,14" />
            <path d="M15,26 Q25,28 35,26 T55,26 Q65,28 68,26" />
            <path d="M15,38 Q25,40 35,38 T55,38 Q65,40 68,38" />
          </g>
          {/* Nails/screws */}
          <g fill={accentBrown}>
            <circle cx="15" cy="14" r="1.5" />
            <circle cx="65" cy="14" r="1.5" />
            <circle cx="15" cy="26" r="1.5" />
            <circle cx="65" cy="26" r="1.5" />
            <circle cx="15" cy="38" r="1.5" />
            <circle cx="65" cy="38" r="1.5" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" top="20px" right="20px" opacity={0.6}>
        <svg width="60" height="100" viewBox="0 0 60 100">
          {/* Rope/twine elements */}
          <g stroke={accentBrown} strokeWidth="3" fill="none" strokeLinecap="round">
            <path d="M30,10 Q35,20 30,30 Q25,40 30,50 Q35,60 30,70 Q25,80 30,90" />
          </g>
          <g stroke={accentBrown} strokeWidth="1.5" fill="none" opacity="0.7">
            <path d="M25,15 Q30,25 25,35 Q20,45 25,55 Q30,65 25,75 Q20,85 25,95" />
            <path d="M35,15 Q40,25 35,35 Q30,45 35,55 Q40,65 35,75 Q30,85 35,95" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" left="30px" opacity={0.5}>
        <svg width="100" height="60" viewBox="0 0 100 60">
          {/* Pine branches */}
          <g stroke={accentForest} strokeWidth="2" fill="none">
            <path d="M20,40 Q30,30 40,40 Q50,30 60,40 Q70,30 80,40" />
            <path d="M25,45 Q35,35 45,45 Q55,35 65,45 Q75,35 85,45" />
          </g>
          {/* Pine needles */}
          <g stroke={accentForest} strokeWidth="1" opacity="0.7">
            <path d="M25,38 L22,35 M28,38 L25,35 M31,38 L28,35" />
            <path d="M35,38 L32,35 M38,38 L35,35 M41,38 L38,35" />
            <path d="M45,38 L42,35 M48,38 L45,35 M51,38 L48,35" />
            <path d="M55,38 L52,35 M58,38 L55,35 M61,38 L58,35" />
          </g>
          {/* Pine cones */}
          <g fill={accentBrown} opacity="0.6">
            <ellipse cx="30" cy="25" rx="3" ry="6" />
            <ellipse cx="50" cy="25" rx="3" ry="6" />
            <ellipse cx="70" cy="25" rx="3" ry="6" />
          </g>
        </svg>
      </Box>

      <Box position="absolute" bottom="20px" right="30px" opacity={0.5}>
        <svg width="80" height="60" viewBox="0 0 80 60">
          {/* Wildflowers */}
          <g stroke={accentForest} strokeWidth="2" fill="none">
            <path d="M20,50 L20,30" />
            <path d="M35,50 L35,25" />
            <path d="M50,50 L50,30" />
            <path d="M65,50 L65,28" />
          </g>
          {/* Flower heads */}
          <g fill={accentCream}>
            <circle cx="20" cy="30" r="4" stroke={accentBrown} strokeWidth="1" />
            <circle cx="35" cy="25" r="5" stroke={accentBrown} strokeWidth="1" />
            <circle cx="50" cy="30" r="4" stroke={accentBrown} strokeWidth="1" />
            <circle cx="65" cy="28" r="4" stroke={accentBrown} strokeWidth="1" />
          </g>
          {/* Flower centers */}
          <g fill={accentBrown}>
            <circle cx="20" cy="30" r="1.5" />
            <circle cx="35" cy="25" r="2" />
            <circle cx="50" cy="30" r="1.5" />
            <circle cx="65" cy="28" r="1.5" />
          </g>
        </svg>
      </Box>

      <CardBody p={{ base: 8, md: 10 }} position="relative" zIndex={1}>
        <VStack spacing={{ base: 6, md: 8 }} textAlign="center">
          {/* Rustic header with wood plank */}
          <VStack spacing={4}>
            <Box
              bg={accentBrown}
              color={accentCream}
              p={3}
              rounded="md"
              border="2px solid"
              borderColor={accentBrown}
              position="relative"
              transform="rotate(-1deg)"
            >
              <Text
                fontSize={{ base: "sm", md: "md" }}
                fontFamily="serif"
                fontWeight="500"
                letterSpacing="2px"
                textTransform="uppercase"
              >
                Together Forever
              </Text>
              {/* Wood screws */}
              <Box position="absolute" top="2px" left="2px" w="4px" h="4px" bg={accentCream} rounded="full" />
              <Box position="absolute" top="2px" right="2px" w="4px" h="4px" bg={accentCream} rounded="full" />
              <Box position="absolute" bottom="2px" left="2px" w="4px" h="4px" bg={accentCream} rounded="full" />
              <Box position="absolute" bottom="2px" right="2px" w="4px" h="4px" bg={accentCream} rounded="full" />
            </Box>

            <svg width="200" height="25" viewBox="0 0 200 25">
              <g stroke={accentForest} strokeWidth="2" fill="none">
                <path d="M20,12 Q60,8 100,12 T180,12" />
                <path d="M30,17 Q70,13 100,17 T170,17" />
              </g>
              <g fill={accentBrown} opacity="0.6">
                <circle cx="100" cy="12" r="5" />
                <circle cx="70" cy="15" r="3" />
                <circle cx="130" cy="15" r="3" />
              </g>
            </svg>
          </VStack>

          {/* Invitation text */}
          <VStack spacing={2}>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              lineHeight="1.6"
            >
              We invite you to celebrate our
            </Text>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color={textSecondary}
              fontFamily="serif"
              lineHeight="1.6"
            >
              rustic country wedding
            </Text>
          </VStack>

          {/* Couple Names in rustic style */}
          <VStack spacing={5}>
            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {firstName}
              <Box
                position="absolute"
                bottom="-8px"
                left="25%"
                w="50%"
                h="2px"
                bg={accentBrown}
                opacity={0.6}
              />
            </Text>

            <Box py={3}>
              <svg width="120" height="50" viewBox="0 0 120 50">
                <g stroke={accentForest} strokeWidth="2" fill="none">
                  <path d="M20,25 Q40,20 60,25 T100,25" />
                </g>
                <text x="60" y="32" textAnchor="middle" fontSize="24" fill={accentBrown} fontFamily="serif">&amp;</text>
                <g fill={accentForest} opacity="0.6">
                  <circle cx="30" cy="20" r="3" />
                  <circle cx="90" cy="20" r="3" />
                </g>
                {/* Small leaves */}
                <g stroke={accentForest} strokeWidth="1" fill="none">
                  <path d="M25,18 Q30,15 35,18" />
                  <path d="M85,18 Q90,15 95,18" />
                </g>
              </svg>
            </Box>

            <Text
              fontSize={{ base: "4xl", md: "5xl" }}
              fontFamily="serif"
              color={textPrimary}
              fontWeight="400"
              textShadow="0 2px 4px rgba(0,0,0,0.1)"
              position="relative"
            >
              {secondName}
              <Box
                position="absolute"
                bottom="-8px"
                left="25%"
                w="50%"
                h="2px"
                bg={accentBrown}
                opacity={0.6}
              />
            </Text>
          </VStack>

          <Divider borderColor={accentBrown} opacity={0.5} borderWidth="2px" />

          {/* Date in rustic wooden sign style */}
          {dateInfo && (
            <VStack spacing={4}>
              <Box
                bg={accentBrown}
                color={accentCream}
                p={6}
                rounded="lg"
                border="3px solid"
                borderColor={accentBrown}
                position="relative"
                transform="rotate(1deg)"
                shadow="lg"
              >
                <VStack spacing={2}>
                  <Text
                    fontSize={{ base: "xl", md: "2xl" }}
                    fontWeight="600"
                    letterSpacing="2px"
                    textTransform="uppercase"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                  <Text
                    fontSize={{ base: "lg", md: "xl" }}
                    letterSpacing="1px"
                  >
                    {dateInfo.month} {dateInfo.day}, {dateInfo.year}
                  </Text>
                  <Text
                    fontSize={{ base: "md", md: "lg" }}
                    mt={1}
                  >
                    {weddingTime}
                  </Text>
                </VStack>

                {/* Rope corners */}
                <Box position="absolute" top="-5px" left="-5px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke={accentCream} strokeWidth="2" fill="none" />
                    <circle cx="10" cy="10" r="3" fill={accentCream} />
                  </svg>
                </Box>
                <Box position="absolute" top="-5px" right="-5px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke={accentCream} strokeWidth="2" fill="none" />
                    <circle cx="10" cy="10" r="3" fill={accentCream} />
                  </svg>
                </Box>
                <Box position="absolute" bottom="-5px" left="-5px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke={accentCream} strokeWidth="2" fill="none" />
                    <circle cx="10" cy="10" r="3" fill={accentCream} />
                  </svg>
                </Box>
                <Box position="absolute" bottom="-5px" right="-5px">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <circle cx="10" cy="10" r="8" stroke={accentCream} strokeWidth="2" fill="none" />
                    <circle cx="10" cy="10" r="3" fill={accentCream} />
                  </svg>
                </Box>
              </Box>
            </VStack>
          )}

          {/* Venue with rustic styling */}
          {wedding.venue && (
            <VStack spacing={3}>
              <svg width="180" height="25" viewBox="0 0 180 25">
                <g stroke={accentForest} strokeWidth="2" fill="none">
                  <path d="M20,12 Q50,8 90,12 T160,12" />
                  <path d="M30,17 Q60,13 90,17 T150,17" />
                </g>
                <g fill={accentBrown} opacity="0.6">
                  <rect x="85" y="8" width="10" height="8" />
                  <circle cx="60" cy="15" r="3" />
                  <circle cx="120" cy="15" r="3" />
                </g>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                color={textPrimary}
                fontFamily="serif"
                fontWeight="500"
                letterSpacing="1px"
              >
                {wedding.venue}
              </Text>

              {wedding.address && (
                <Text
                  fontSize={{ base: "md", md: "lg" }}
                  color={textSecondary}
                  fontFamily="serif"
                  textAlign="center"
                  maxW="350px"
                >
                  {wedding.address}
                </Text>
              )}
            </VStack>
          )}

          <Divider borderColor={accentBrown} opacity={0.5} borderWidth="2px" />

          {/* RSVP in rustic style */}
          {showRSVP && (
            <VStack spacing={4}>
              <svg width="160" height="30" viewBox="0 0 160 30">
                <g stroke={accentBrown} strokeWidth="2" fill="none">
                  <rect x="50" y="10" width="60" height="10" fill={accentBrown} opacity="0.2" />
                  <circle cx="40" cy="15" r="8" stroke={accentForest} strokeWidth="1.5" fill="none" />
                  <circle cx="120" cy="15" r="8" stroke={accentForest} strokeWidth="1.5" fill="none" />
                </g>
                <g fill={accentBrown}>
                  <circle cx="40" cy="15" r="3" />
                  <circle cx="120" cy="15" r="3" />
                  <circle cx="55" cy="15" r="1.5" />
                  <circle cx="105" cy="15" r="1.5" />
                </g>
              </svg>

              <Text
                fontSize={{ base: "xl", md: "2xl" }}
                fontFamily="serif"
                color={accentBrown}
                fontWeight="500"
                letterSpacing="2px"
                textTransform="uppercase"
              >
                Please Reply
              </Text>

              {wedding.rsvpDate && (
                <Text
                  fontSize="md"
                  color={textSecondary}
                  fontFamily="serif"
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
                    >
                      {contact.trim()}
                    </Text>
                  ))}
                </VStack>
              )}
            </VStack>
          )}

          {/* Bottom rustic decoration */}
          <Box pt={4}>
            <svg width="240" height="30" viewBox="0 0 240 30">
              <g stroke={accentForest} strokeWidth="2" fill="none">
                <path d="M20,15 Q70,10 120,15 T220,15" />
                <path d="M30,20 Q80,15 120,20 T210,20" />
              </g>
              <g fill={accentBrown} opacity="0.6">
                <rect x="115" y="11" width="10" height="8" />
                <circle cx="80" cy="18" r="4" />
                <circle cx="160" cy="18" r="4" />
                <circle cx="50" cy="12" r="3" />
                <circle cx="190" cy="12" r="3" />
              </g>
              {/* Small pine branches */}
              <g stroke={accentForest} strokeWidth="1" opacity="0.7">
                <path d="M75,16 L85,16 M78,13 L82,13 M78,19 L82,19" />
                <path d="M155,16 L165,16 M158,13 L162,13 M158,19 L162,19" />
              </g>
            </svg>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default RusticDesign;