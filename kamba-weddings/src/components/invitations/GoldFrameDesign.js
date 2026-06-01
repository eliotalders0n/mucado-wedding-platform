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

const vineGold = "#b29252";
const charcoal = "#555555";
const softGray = "#8b8b8b";

const ToFlourish = () => (
  <Box position="relative" w={{ base: "150px", md: "184px" }} h={{ base: "48px", md: "60px" }}>
    <Box
      as="svg"
      viewBox="0 0 200 70"
      width="100%"
      height="100%"
      color="#999189"
      aria-hidden="true"
    >
      <path
        d="M6 48C22 24 48 18 86 34C110 44 138 44 194 15"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M9 45C31 56 55 58 88 45C119 33 146 33 193 50"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </Box>
    <Text
      position="absolute"
      inset="0"
      display="flex"
      alignItems="center"
      justifyContent="center"
      fontSize={{ base: "46px", md: "56px" }}
      lineHeight="1"
      color="#9f978e"
      fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
    >
      to
    </Text>
  </Box>
);

const GoldFrameDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const eventDate = wedding.date ? new Date(wedding.date) : null;
  const weekday = eventDate
    ? eventDate.toLocaleDateString("en-US", { weekday: "long" }).toUpperCase()
    : "SATURDAY";
  const dayNumber = eventDate ? eventDate.getDate() : 18;
  const year = eventDate ? eventDate.getFullYear() : 2028;
  const month = eventDate
    ? eventDate.toLocaleDateString("en-US", { month: "long" }).toUpperCase()
    : "SEPTEMBER";

  const ones = [
    "",
    "ONE",
    "TWO",
    "THREE",
    "FOUR",
    "FIVE",
    "SIX",
    "SEVEN",
    "EIGHT",
    "NINE",
    "TEN",
    "ELEVEN",
    "TWELVE",
    "THIRTEEN",
    "FOURTEEN",
    "FIFTEEN",
    "SIXTEEN",
    "SEVENTEEN",
    "EIGHTEEN",
    "NINETEEN",
  ];
  const tens = ["", "", "TWENTY", "THIRTY"];

  const numberToWords = (value) => {
    if (value < 20) return ones[value];
    if (value < 40) {
      const ten = tens[Math.floor(value / 10)];
      const unit = value % 10;
      return unit ? `${ten}-${ones[unit]}` : ten;
    }
    return String(value);
  };

  const yearWords = eventDate
    ? `${numberToWords(Math.floor(year / 1000))}-THOUSAND ${numberToWords(
        year % 100,
      )}`
    : "TWO-THOUSAND TWENTY-EIGHT";

  const timeLabel = weddingTime
    ? `AT ${weddingTime
        .replace(/\s?(AM|PM)$/i, " O'CLOCK")
        .replace(":00", "")}`
    : "AT FOUR O'CLOCK";

  const hostLines = wedding.invitationHosts
    ? wedding.invitationHosts
        .split(/[\n,]+/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 2)
    : [];

  const getNameSizing = (name) => {
    const length = (name || "").length;
    if (length >= 9) {
      return {
        fontSize: { base: "32px", md: "42px" },
        letterSpacing: { base: "0.18em", md: "0.22em" },
        paddingLeft: { base: "0.18em", md: "0.22em" },
      };
    }

    if (length >= 7) {
      return {
        fontSize: { base: "36px", md: "46px" },
        letterSpacing: { base: "0.2em", md: "0.24em" },
        paddingLeft: { base: "0.2em", md: "0.24em" },
      };
    }

    return {
      fontSize: { base: "40px", md: "50px" },
      letterSpacing: { base: "0.22em", md: "0.26em" },
      paddingLeft: { base: "0.22em", md: "0.26em" },
    };
  };

  const firstNameStyle = getNameSizing(firstName);
  const secondNameStyle = getNameSizing(secondName);

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
      w="full"
      mx="auto"
      bg="#fbfaf7"
      rounded="none"
      border="1px solid"
      borderColor="#efe7d7"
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
        inset={{ base: "14px", md: "18px" }}
        border="1px solid"
        borderColor="#ccb47f"
        pointerEvents="none"
      />

      <CardBody
        p={{ base: 5, md: 7 }}
        position="relative"
        zIndex={1}
        minH={{ base: "448px", md: "560px" }}
      >
        <VStack h="full" justify="space-between" textAlign="center">
          <VStack spacing={{ base: 4, md: 5 }} pt={{ base: 10, md: 14 }}>
            <VStack spacing={{ base: 1, md: 1.5 }} maxW="248px" px={2}>
              {hostLines.map((line, index) => (
                <Text
                  key={`${line}-${index}`}
                  fontSize={{ base: "9px", md: "10px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.18em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {line}
                </Text>
              ))}

              <Text
                fontSize={{ base: "9px", md: "10px" }}
                color={softGray}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.18em"
                textTransform="uppercase"
                lineHeight="1.1"
                pt={hostLines.length > 0 ? 1 : 0}
              >
                Request The Pleasure Of Your Company
              </Text>
              <Text
                fontSize={{ base: "9px", md: "10px" }}
                color={softGray}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.18em"
                textTransform="uppercase"
                lineHeight="1.1"
              >
                {invitationCopy?.formalSubline || "At This Event"}
              </Text>
            </VStack>

            <VStack spacing={{ base: 2, md: 2.5 }} pt={{ base: 2, md: 3 }}>
              <Text
                fontSize={firstNameStyle.fontSize}
                color={charcoal}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing={firstNameStyle.letterSpacing}
                textTransform="uppercase"
                lineHeight="1"
                pl={firstNameStyle.paddingLeft}
              >
                {firstName}
              </Text>
              {invitationCopy?.isWedding ? (
                <ToFlourish />
              ) : (
                <Box w="56px" h="1px" bg="#cfc6b7" />
              )}
              <Text
                fontSize={secondNameStyle.fontSize}
                color={charcoal}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing={secondNameStyle.letterSpacing}
                textTransform="uppercase"
                lineHeight="1"
                pl={secondNameStyle.paddingLeft}
              >
                {secondName}
              </Text>
            </VStack>

            <HStack
              align="stretch"
              justify="center"
              spacing={{ base: 4, md: 5 }}
              w="full"
              maxW="270px"
              pt={{ base: 1, md: 2 }}
            >
              <VStack spacing={1} flex="1">
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {`${weekday} THE`}
                </Text>
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {`${numberToWords(dayNumber)}TH DAY`}
                </Text>
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {`OF ${month}`}
                </Text>
              </VStack>

              <Divider orientation="vertical" borderColor="#cfc6b7" h="72px" />

              <VStack spacing={1} flex="1">
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {yearWords.split(" ")[0]}
                </Text>
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {yearWords.split(" ").slice(1).join(" ")}
                </Text>
                <Text
                  fontSize={{ base: "10px", md: "11px" }}
                  color={softGray}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  lineHeight="1.05"
                >
                  {timeLabel}
                </Text>
              </VStack>
            </HStack>

            <VStack spacing={1} pt={{ base: 1, md: 2 }}>
              <Text
                fontSize={{ base: "24px", md: "31px" }}
                lineHeight="1"
                color="#98918b"
                fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
              >
                {wedding.venue || "Marble Collegiate Church"}
              </Text>
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={softGray}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.14em"
                textTransform="uppercase"
              >
                {wedding.address || "New York, New York"}
              </Text>
            </VStack>
          </VStack>

          {showRSVP && (
            <Box w="full" pt={{ base: 2, md: 3 }}>
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={softGray}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing="0.1em"
                textAlign="left"
              >
                {invitationCopy?.followLine || "program to follow"}
              </Text>
            </Box>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export default GoldFrameDesign;
