import {
  Box,
  Card,
  CardBody,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";

const BotanicalMonogram = () => (
  <Box
    as="svg"
    viewBox="0 0 110 170"
    width={{ base: "72px", md: "88px" }}
    height={{ base: "112px", md: "136px" }}
    color="#222222"
    aria-hidden="true"
  >
    <path
      d="M52 154C48 118 55 84 67 45"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M56 92C48 78 34 64 20 54"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M64 73C75 56 86 38 94 18"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M52 111C43 103 35 98 25 94"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M63 106C74 97 84 89 93 80"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M23 55C33 41 43 34 56 28C53 43 42 55 23 55Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M51 36C59 18 69 8 84 3C82 24 71 36 51 36Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M67 75C78 57 89 49 106 45C102 64 90 76 67 75Z"
      stroke="currentColor"
      strokeWidth="1.4"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M21 96C31 84 39 79 51 76C48 91 39 100 21 96Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
      strokeLinejoin="round"
    />
    <path
      d="M39 121C48 111 55 107 66 105C63 118 56 126 39 121Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="none"
      strokeLinejoin="round"
    />
  </Box>
);

const EditorialMonogramDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const initials = {
    first: firstName?.charAt(0)?.toUpperCase() || "A",
    second: secondName?.charAt(0)?.toUpperCase() || "J",
  };

  const ceremonyTime = weddingTime
    ?.replace(/^AT\s+/i, "")
    .replace(":00 ", " ")
    .toUpperCase();

  const rsvpBy = wedding.rsvpDate
    ? new Date(wedding.rsvpDate).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
      })
    : null;

  const rsvpContacts = wedding.rsvpContact
    ? wedding.rsvpContact
        .split(/[\n,]+/)
        .map((contact) => contact.trim())
        .filter(Boolean)
    : [];

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
      w="full"
      mx="auto"
      bg="#f4efe6"
      color="#1f1f1f"
      rounded="none"
      border="1px solid"
      borderColor="#ddd3c5"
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
        bg="linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(244,239,230,0.1) 32%, rgba(232,223,210,0.22) 100%)"
        pointerEvents="none"
      />

      <CardBody
        p={{ base: 5, md: 6 }}
        position="relative"
        zIndex={1}
        minH={{ base: "448px", md: "560px" }}
      >
        <VStack h="full" justify="space-between" textAlign="center">
          <VStack spacing={{ base: 4, md: 5 }} pt={2}>
            <Text
              fontSize={{ base: "10px", md: "11px" }}
              letterSpacing={{ base: "0.32em", md: "0.36em" }}
              textTransform="uppercase"
              fontFamily="'Cormorant Garamond', Georgia, serif"
            >
              {invitationCopy?.titleLine || "Event Invitation"}
            </Text>

            <HStack
              align="center"
              justify="center"
              spacing={{ base: 2, md: 4 }}
              w="full"
            >
              <Text
                fontSize={{ base: "72px", md: "88px" }}
                lineHeight="0.9"
                fontWeight="400"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              >
                {initials.first}
              </Text>
              <BotanicalMonogram />
              <Text
                fontSize={{ base: "72px", md: "88px" }}
                lineHeight="0.9"
                fontWeight="400"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              >
                {initials.second}
              </Text>
            </HStack>

            <HStack
              spacing={3}
              justify="center"
              flexWrap="wrap"
              textTransform="uppercase"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              letterSpacing={{ base: "0.16em", md: "0.18em" }}
              lineHeight="1"
            >
              <Text fontSize={{ base: "20px", md: "24px" }}>{firstName}</Text>
              <Text
                fontSize={{ base: "12px", md: "13px" }}
                letterSpacing={{ base: "0.24em", md: "0.28em" }}
              >
                and
              </Text>
              <Text fontSize={{ base: "20px", md: "24px" }}>{secondName}</Text>
            </HStack>

            {dateInfo && (
              <HStack
                w="full"
                align="center"
                justify="center"
                spacing={{ base: 3, md: 4 }}
                pt={{ base: 1, md: 2 }}
              >
                <VStack spacing={2} minW={{ base: "78px", md: "96px" }}>
                  <Box w="full" h="1px" bg="#746b60" opacity={0.45} />
                  <Text
                    fontSize={{ base: "11px", md: "13px" }}
                    letterSpacing={{ base: "0.12em", md: "0.14em" }}
                    textTransform="uppercase"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                  >
                    {dateInfo.dayOfWeek}
                  </Text>
                  <Box w="full" h="1px" bg="#746b60" opacity={0.45} />
                </VStack>

                <Box
                  border="1px solid"
                  borderColor="#95897b"
                  px={{ base: 4, md: 5 }}
                  py={{ base: 3, md: 4 }}
                  minW={{ base: "92px", md: "104px" }}
                >
                  <VStack spacing={0} lineHeight="1">
                    <Text
                      fontSize={{ base: "16px", md: "18px" }}
                      textTransform="uppercase"
                      fontFamily="'Cormorant Garamond', Georgia, serif"
                      letterSpacing={{ base: "0.12em", md: "0.14em" }}
                    >
                      {dateInfo.month}
                    </Text>
                    <Text
                      fontSize={{ base: "46px", md: "56px" }}
                      fontFamily="'Cormorant Garamond', Georgia, serif"
                    >
                      {dateInfo.day}
                    </Text>
                    <Text
                      fontSize={{ base: "16px", md: "18px" }}
                      fontFamily="'Cormorant Garamond', Georgia, serif"
                      letterSpacing={{ base: "0.06em", md: "0.08em" }}
                    >
                      {dateInfo.year}
                    </Text>
                  </VStack>
                </Box>

                <VStack spacing={2} minW={{ base: "78px", md: "96px" }}>
                  <Box w="full" h="1px" bg="#746b60" opacity={0.45} />
                  <Text
                    fontSize={{ base: "11px", md: "13px" }}
                    letterSpacing={{ base: "0.12em", md: "0.14em" }}
                    textTransform="uppercase"
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                  >
                    {ceremonyTime ? `At ${ceremonyTime}` : "At 5 PM"}
                  </Text>
                  <Box w="full" h="1px" bg="#746b60" opacity={0.45} />
                </VStack>
              </HStack>
            )}

            <VStack spacing={1} pt={{ base: 2, md: 3 }}>
              <Text
                fontSize={{ base: "18px", md: "22px" }}
                textTransform="uppercase"
                fontWeight="600"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                letterSpacing={{ base: "0.08em", md: "0.1em" }}
                maxW="280px"
              >
                {wedding.venue || "Main Location Here"}
              </Text>
              <Text
                fontSize={{ base: "16px", md: "18px" }}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                maxW="280px"
              >
                {wedding.address || "Detailed address here"}
              </Text>
            </VStack>
          </VStack>

          {showRSVP && (
            <VStack spacing={1} pb={2}>
              <Text
                fontSize={{ base: "13px", md: "14px" }}
                letterSpacing={{ base: "0.12em", md: "0.14em" }}
                textTransform="uppercase"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              >
                {rsvpBy ? `R.S.V.P. By ${rsvpBy.toUpperCase()}` : "R.S.V.P."}
              </Text>

              {rsvpContacts.length > 0 &&
                rsvpContacts.map((contact, index) => (
                  <Text
                    key={`${contact}-${index}`}
                    fontSize={{ base: "15px", md: "16px" }}
                    fontFamily="'Cormorant Garamond', Georgia, serif"
                    lineHeight="1.25"
                  >
                    {contact}
                  </Text>
                ))}
            </VStack>
          )}
        </VStack>
      </CardBody>
    </Card>
  );
};

export default EditorialMonogramDesign;
