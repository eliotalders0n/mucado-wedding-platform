import { Box, Card, CardBody, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";

const textInk = "#868074";

const SideBotanicalDesign = ({
  wedding,
  showRSVP,
  firstName,
  secondName,
  dateInfo,
  weddingTime,
  invitationCopy,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const compactDate = wedding.date
    ? new Date(wedding.date)
        .toLocaleDateString("en-US", {
          month: "2-digit",
          day: "2-digit",
          year: "2-digit",
        })
        .replace(/\//g, " ")
    : "08 21 27";

  return (
    <Card
      maxW={{ base: "320px", sm: "360px", md: "400px" }}
      w={{ base: "320px", sm: "360px", md: "400px" }}
      mx="auto"
      bg="#fbf7f1"
      rounded="none"
      border="1px solid"
      borderColor="#f0e9dc"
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
        bg="linear-gradient(180deg, rgba(255,255,255,0.35) 0%, rgba(251,247,241,0.94) 100%)"
        pointerEvents="none"
      />

      <CardBody
        p={{ base: 5, md: 6 }}
        position="relative"
        zIndex={1}
        minH={{ base: "448px", md: "560px" }}
      >
        <Box
          h="full"
          display="flex"
          alignItems="flex-start"
          justifyContent="center"
          pt={{ base: 7, md: 9 }}
        >
          <VStack
            spacing={{ base: 6, md: 7 }}
            align="center"
            textAlign="center"
            w={{ base: "210px", md: "250px" }}
          >
            <VStack spacing={1}>
              <Text
                fontSize={{ base: "10px", md: "11px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
                letterSpacing="0.08em"
                lineHeight="1.1"
              >
                you&apos;re invited
              </Text>
              <Text
                fontSize={{ base: "9px", md: "10px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.24em"
                textTransform="uppercase"
              >
                {invitationCopy?.sideTitle || "to the event"}
              </Text>
            </VStack>

            <VStack spacing={{ base: 1.5, md: 2 }}>
              <Text
                fontSize={{ base: "36px", md: "48px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="400"
                lineHeight="0.95"
              >
                {firstName}
              </Text>
              {invitationCopy?.andConnector && (
                <Text
                  fontSize={{ base: "24px", md: "30px" }}
                  color={textInk}
                  fontFamily="'Snell Roundhand', 'Brush Script MT', cursive"
                  lineHeight="0.8"
                >
                  {invitationCopy.andConnector}
                </Text>
              )}
              <Text
                fontSize={{ base: "36px", md: "48px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="400"
                lineHeight="0.95"
              >
                {secondName}
              </Text>
            </VStack>

            <VStack spacing={{ base: 2, md: 3 }}>
              <Text
                fontSize={{ base: "25px", md: "34px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="500"
                letterSpacing="0.12em"
                textTransform="uppercase"
              >
                {compactDate}
              </Text>
              <Box w={{ base: "34px", md: "42px" }} h="1px" bg="#cfc2ac" />
            </VStack>

            <VStack spacing={{ base: 0.5, md: 1 }}>
              <Text
                fontSize={{ base: "11px", md: "12px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.05em"
                textTransform="lowercase"
                lineHeight="1.2"
                maxW="205px"
              >
                {`${(wedding.venue || "King Street Ballroom")} in ${(wedding.address || "Seattle, WA")}`.toLowerCase()}
              </Text>
              <Text
                fontSize={{ base: "9px", md: "10px" }}
                color={textInk}
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontWeight="600"
                letterSpacing="0.18em"
                textTransform="uppercase"
              >
                {weddingTime
                  ? weddingTime.replace(/\s?(AM|PM)$/i, " in the afternoon")
                  : "4 o'clock in the afternoon"}
              </Text>
              {showRSVP && (
                <Text
                  fontSize={{ base: "9px", md: "10px" }}
                  color={textInk}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="600"
                  letterSpacing="0.18em"
                  textTransform="uppercase"
                >
                  {invitationCopy?.followLine || "program to follow"}
                </Text>
              )}
            </VStack>
          </VStack>
        </Box>
      </CardBody>
    </Card>
  );
};

export default SideBotanicalDesign;
