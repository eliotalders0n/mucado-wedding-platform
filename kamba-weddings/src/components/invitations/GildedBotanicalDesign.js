import {
  Box,
  Card,
  CardBody,
  Divider,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";

const gold = "#a8863b";
const goldSoft = "#c9b37a";
const goldHighlight = "#efe0a6";
const goldShadow = "#80622a";

const BotanicalCorner = ({ flipped = false, ...props }) => (
  <Box
    as="svg"
    viewBox="0 0 180 180"
    width={{ base: "116px", md: "144px" }}
    height={{ base: "116px", md: "144px" }}
    color={gold}
    transform={flipped ? "scale(-1, -1)" : undefined}
    transformOrigin="center"
    aria-hidden="true"
    {...props}
  >
    <path
      d="M160 10C146 18 133 34 126 54"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M147 27C136 33 126 43 121 55"
      stroke="currentColor"
      strokeWidth="1.5"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M128 56C121 69 116 84 112 102"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M111 103C95 115 76 124 55 132"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M53 133C39 142 27 154 18 169"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M126 54C138 44 149 39 164 37C156 48 145 55 126 54Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M118 72C131 61 143 56 160 56C151 69 138 75 118 72Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M106 96C118 87 129 82 144 82C136 94 124 99 106 96Z"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M83 118C93 108 103 102 117 100C110 113 99 120 83 118Z"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M62 130C71 121 80 117 93 116C86 127 77 133 62 130Z"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M112 100C121 112 132 119 146 123"
      stroke="currentColor"
      strokeWidth="1.3"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M88 116C96 127 106 135 118 140"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
      strokeLinecap="round"
    />
    <circle cx="138" cy="105" r="2.8" fill="currentColor" opacity="0.9" />
    <circle cx="123" cy="124" r="2.3" fill="currentColor" opacity="0.8" />
    <circle cx="96" cy="145" r="2.5" fill="currentColor" opacity="0.8" />
  </Box>
);

const CalendarIcon = () => (
  <Box as="svg" viewBox="0 0 24 24" width="20px" height="20px" color={gold}>
    <rect
      x="3.5"
      y="5.5"
      width="17"
      height="15"
      rx="2.2"
      stroke="currentColor"
      strokeWidth="1.7"
      fill="none"
    />
    <path d="M3.5 9.5H20.5" stroke="currentColor" strokeWidth="1.7" />
    <path
      d="M8 3.5V7.5M16 3.5V7.5"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <circle cx="16.8" cy="16.2" r="4.2" fill="white" />
    <path
      d="M16.8 13.8V16.4L18.6 17.6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16.8" cy="16.2" r="4.2" stroke="currentColor" strokeWidth="1.4" fill="none" />
  </Box>
);

const PinIcon = () => (
  <Box as="svg" viewBox="0 0 24 24" width="20px" height="20px" color={gold}>
    <path
      d="M12 21C15.8 16.2 18 13.4 18 9.8A6 6 0 1 0 6 9.8C6 13.4 8.2 16.2 12 21Z"
      stroke="currentColor"
      strokeWidth="1.7"
      fill="none"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="10" r="2.2" fill="currentColor" />
  </Box>
);

const GildedBotanicalDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const formattedDate = wedding.date
    ? new Date(wedding.date).toLocaleDateString("en-GB")
    : "19/10/2025";

  const formattedTime = weddingTime
    ? weddingTime.replace(/\s?(AM|PM)$/i, "").trim()
    : "08:00";

  const addressLines = wedding.address
    ? wedding.address
        .split(",")
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 3)
    : ["Jerusalem"];

  const rsvpContacts = wedding.rsvpContact
    ? wedding.rsvpContact
        .split(/[\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  const leftContacts = rsvpContacts.filter((_, index) => index % 2 === 0);
  const rightContacts = rsvpContacts.filter((_, index) => index % 2 === 1);

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
      w="full"
      mx="auto"
      bg="#f7f4ef"
      rounded="none"
      border="1px solid"
      borderColor="#e7dece"
      shadow="xl"
      position="relative"
      overflow="hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      transform={isHovered ? "translateY(-2px)" : "translateY(0)"}
      transition="transform 0.25s ease, box-shadow 0.25s ease"
    >
      <Box
        position="absolute"
        inset="0"
      bg="
          radial-gradient(circle at 18% 16%, rgba(154, 154, 154, 0.16), transparent 31%),
          radial-gradient(circle at 83% 27%, rgba(172, 172, 172, 0.12), transparent 24%),
          radial-gradient(circle at 78% 56%, rgba(155, 155, 155, 0.12), transparent 25%),
          radial-gradient(circle at 29% 74%, rgba(164, 164, 164, 0.14), transparent 23%),
          radial-gradient(circle at 60% 88%, rgba(186, 186, 186, 0.1), transparent 18%),
          linear-gradient(180deg, rgba(255,255,255,0.84) 0%, rgba(247,244,239,0.92) 100%)
        "
        pointerEvents="none"
      />

      <Box
        position="absolute"
        inset="0"
        bg="linear-gradient(90deg, rgba(201,179,122,0.08) 0%, transparent 14%, transparent 86%, rgba(201,179,122,0.06) 100%)"
        pointerEvents="none"
      />

      <BotanicalCorner
        position="absolute"
        top="-26px"
        right="-22px"
        opacity={0.92}
      />
      <BotanicalCorner
        position="absolute"
        bottom="-28px"
        left="-22px"
        flipped={true}
        opacity={0.92}
      />

      <CardBody
        p={{ base: 5, md: 6 }}
        position="relative"
        zIndex={1}
        minH={{ base: "448px", md: "560px" }}
      >
        <VStack h="full" justify="space-between" textAlign="center">
          <VStack spacing={{ base: 5, md: 6 }} pt={{ base: 8, md: 10 }}>
            <VStack spacing={1} maxW="235px">
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={gold}
                fontWeight="600"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.12em"
                lineHeight="1.15"
                textShadow={`0 1px 0 rgba(255,255,255,0.75), 0 0 1px ${goldSoft}`}
              >
                With tremendous gratitude to Hashem
              </Text>
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={gold}
                fontWeight="600"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.12em"
                lineHeight="1.15"
                textShadow={`0 1px 0 rgba(255,255,255,0.75), 0 0 1px ${goldSoft}`}
              >
                We invite you to celebrate with us
              </Text>
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={gold}
                fontWeight="600"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.12em"
                lineHeight="1.15"
                textShadow={`0 1px 0 rgba(255,255,255,0.75), 0 0 1px ${goldSoft}`}
              >
                {invitationCopy?.celebrationLine || "this event"}
              </Text>
            </VStack>

            <VStack spacing={0.5}>
              <Text
                fontSize={{ base: "60px", md: "78px" }}
                lineHeight="0.92"
                color={gold}
                fontWeight="400"
                fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
                textShadow={`0 1px 0 rgba(255,255,255,0.95), 0 0 1px ${goldHighlight}, 1px 1px 0 ${goldShadow}`}
              >
                {firstName}
              </Text>
              {invitationCopy?.andConnector && (
                <Text
                  fontSize={{ base: "12px", md: "13px" }}
                  color={gold}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.18em"
                  textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                >
                  {invitationCopy.andConnector}
                </Text>
              )}
              <Text
                fontSize={{ base: "60px", md: "78px" }}
                lineHeight="0.92"
                color={gold}
                fontWeight="400"
                fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
                textShadow={`0 1px 0 rgba(255,255,255,0.95), 0 0 1px ${goldHighlight}, 1px 1px 0 ${goldShadow}`}
              >
                {secondName}
              </Text>
            </VStack>

            <HStack
              align="start"
              justify="center"
              spacing={{ base: 4, md: 7 }}
              w="full"
              maxW="270px"
              pt={{ base: 1, md: 2 }}
            >
              <VStack spacing={1} flex="1" minW="0">
                <Box filter="drop-shadow(0 1px 0 rgba(255,255,255,0.65))">
                  <CalendarIcon />
                </Box>
                <Text
                  fontSize={{ base: "11px", md: "12px" }}
                  color={gold}
                  fontWeight="600"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  lineHeight="1.1"
                  textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                >
                  {formattedDate}
                </Text>
                <Text
                  fontSize={{ base: "11px", md: "12px" }}
                  color={gold}
                  fontWeight="600"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  lineHeight="1.1"
                  textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                >
                  {dateInfo?.dayOfWeek ? dateInfo.dayOfWeek : "Sunday"}
                </Text>
                <Text
                  fontSize={{ base: "11px", md: "12px" }}
                  color={gold}
                  fontWeight="600"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  lineHeight="1.1"
                  textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                >
                  {formattedTime}
                </Text>
              </VStack>

              <Divider orientation="vertical" borderColor="#dbc99d" h="84px" />

              <VStack spacing={1} flex="1" minW="0">
                <Box filter="drop-shadow(0 1px 0 rgba(255,255,255,0.65))">
                  <PinIcon />
                </Box>
                <Text
                  fontSize={{ base: "12px", md: "13px" }}
                  color={gold}
                  fontWeight="700"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  maxW="122px"
                  lineHeight="1.1"
                  textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                >
                  {wedding.venue || "Venue Name"}
                </Text>
                {addressLines.map((line, index) => (
                  <Text
                    key={`${line}-${index}`}
                    fontSize={{ base: "11px", md: "12px" }}
                    color={gold}
                    fontWeight="500"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    lineHeight="1.08"
                    textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                  >
                    {line}
                  </Text>
                ))}
              </VStack>
            </HStack>
          </VStack>

          <VStack spacing={{ base: 3, md: 4 }} pb={{ base: 6, md: 8 }}>
            <Text
              fontSize={{ base: "11px", md: "12px" }}
              color={gold}
              fontWeight="700"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              letterSpacing="0.22em"
              textTransform="uppercase"
              whiteSpace="nowrap"
              textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
            >
              Looking Forward To Seeing You
            </Text>

            {showRSVP && rsvpContacts.length > 0 && (
              rsvpContacts.length === 1 ? (
                <VStack spacing={0} minH="44px">
                  {rsvpContacts.map((contact, index) => (
                    <Text
                      key={`${contact}-${index}`}
                      fontSize={{ base: "12px", md: "13px" }}
                      color={gold}
                      fontWeight="600"
                      fontFamily="'Cormorant Garamond', Georgia, serif"
                      lineHeight="1.08"
                      textAlign="center"
                      textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                    >
                      {contact}
                    </Text>
                  ))}
                </VStack>
              ) : (
                <HStack
                  align="start"
                  spacing={{ base: 6, md: 10 }}
                  justify="center"
                  minH="44px"
                >
                  <VStack spacing={0} minW="88px">
                    {leftContacts.map((contact, index) => (
                      <Text
                        key={`${contact}-${index}`}
                        fontSize={{ base: "12px", md: "13px" }}
                        color={gold}
                        fontWeight="600"
                        fontFamily="'Cormorant Garamond', Georgia, serif"
                        lineHeight="1.08"
                        textAlign="center"
                        textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                      >
                        {contact}
                      </Text>
                    ))}
                  </VStack>
                  <VStack spacing={0} minW="88px">
                    {rightContacts.map((contact, index) => (
                      <Text
                        key={`${contact}-${index}`}
                        fontSize={{ base: "12px", md: "13px" }}
                        color={gold}
                        fontWeight="600"
                        fontFamily="'Cormorant Garamond', Georgia, serif"
                        lineHeight="1.08"
                        textAlign="center"
                        textShadow={`0 1px 0 rgba(255,255,255,0.8), 0 0 1px ${goldSoft}`}
                      >
                        {contact}
                      </Text>
                    ))}
                  </VStack>
                </HStack>
              )
            )}
          </VStack>
        </VStack>
      </CardBody>
    </Card>
  );
};

export default GildedBotanicalDesign;
