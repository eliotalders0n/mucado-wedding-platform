import {
  Box,
  Badge,
  Card,
  CardBody,
  CardHeader,
  VStack,
  Text,
  Radio,
  RadioGroup,
  Flex,
  HStack,
  IconButton,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { useRef } from "react";
import WeddingInvitation from "./WeddingInvitation";

const designs = [
  {
    id: "modern",
    name: "Modern Minimal",
    description: "Clean lines, minimalist typography, and contemporary design",
  },
  {
    id: "editorial-monogram",
    name: "Editorial Monogram",
    description:
      "Classic serif typography, botanical monogram art, and a formal ceremony layout",
  },
  {
    id: "gilded-botanical",
    name: "Gilded Botanical",
    description:
      "Soft pearl background, gold script names, and ornamental botanical corners",
  },
  {
    id: "gold-frame",
    name: "Gold Frame",
    description:
      "Classic framed stationery with serif names, script accents, and vine corners",
  },
  {
    id: "wreath-monogram",
    name: "Wreath Monogram",
    description:
      "Soft botanical crest, monogram initials, and a delicate heirloom layout",
  },
  {
    id: "side-botanical",
    name: "Side Botanical",
    description:
      "Airy editorial layout with wildflower line art and a soft serif date stack",
  },
  {
    id: "classic",
    name: "Classic Garden",
    description:
      "Elegant watercolor elements with gold accents and classic typography",
  },
];

const InvitationDesignSelector = ({ selectedDesign, onDesignChange }) => {
  const desktopScrollRef = useRef(null);
  const mobileScrollRef = useRef(null);

  const sampleWedding = {
    couple: "Alice & John",
    date: "2024-06-15",
    time: "14:30",
    venue: "Garden Hall",
    address: "123 Main St",
  };

  const scrollRail = (ref, direction) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: direction === "left" ? -280 : 280,
      behavior: "smooth",
    });
  };

  return (
    <RadioGroup value={selectedDesign} onChange={onDesignChange}>
      <Box>
        <Flex
          display={{ base: "flex", md: "none" }}
          align="center"
          justify="space-between"
          mb={3}
          px={1}
        >
          <Box>
            <Text fontSize="sm" color="gray.500">
              Browse designs
            </Text>
          </Box>
          <HStack spacing={2}>
            <Badge variant="subtle" colorScheme="gold">
              {designs.length} styles
            </Badge>
            <IconButton
              aria-label="Previous design"
              icon={<ChevronLeftIcon boxSize={5} />}
              size="sm"
              variant="ghost"
              rounded="full"
              onClick={() => scrollRail(mobileScrollRef, "left")}
            />
            <IconButton
              aria-label="Next design"
              icon={<ChevronRightIcon boxSize={5} />}
              size="sm"
              variant="ghost"
              rounded="full"
              onClick={() => scrollRail(mobileScrollRef, "right")}
            />
          </HStack>
        </Flex>

        {/* Desktop: Horizontal scroll layout */}
        <Box display={{ base: "none", md: "block" }}>
          <Flex align="center" gap={3}>
            <IconButton
              aria-label="Previous design"
              icon={<ChevronLeftIcon boxSize={6} />}
              variant="ghost"
              rounded="full"
              onClick={() => scrollRail(desktopScrollRef, "left")}
            />
            <Flex
              ref={desktopScrollRef}
              overflowX="auto"
              pb={4}
              pr={2}
              flex="1"
              scrollSnapType="x proximity"
              sx={{
                "&::-webkit-scrollbar": {
                  height: "8px",
                },
                "&::-webkit-scrollbar-track": {
                  background: "gray.100",
                  borderRadius: "full",
                },
                "&::-webkit-scrollbar-thumb": {
                  background: "brand.300",
                  borderRadius: "full",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  background: "brand.400",
                },
              }}
            >
              {designs.map((design, index) => (
                <Card
                  key={design.id}
                  cursor="pointer"
                  border="2px solid"
                  borderColor={
                    selectedDesign === design.id ? "brand.500" : "gray.200"
                  }
                  bg={selectedDesign === design.id ? "brand.50" : "white"}
                  onClick={() => onDesignChange(design.id)}
                  transition="all 0.2s"
                  _hover={{ shadow: "md" }}
                  minW="320px"
                  maxW="320px"
                  mr={index < designs.length - 1 ? 6 : 0}
                  flexShrink={0}
                  scrollSnapAlign="start"
                >
                  <CardHeader pb={2}>
                    <Radio value={design.id} colorScheme="brand">
                      <Text fontWeight="bold" color="brand.600">
                        {design.name}
                      </Text>
                    </Radio>
                  </CardHeader>
                  <CardBody pt={0}>
                    <VStack spacing={2} align="stretch">
                      <Box
                        h="420px"
                        bg="gray.50"
                        rounded="md"
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        position="relative"
                        overflow="hidden"
                      >
                        <WeddingInvitation
                          wedding={sampleWedding}
                          design={design.id}
                          showRSVP={false}
                          showPortalLink={false}
                          showShareLink={false}
                          isPreview={true}
                        />
                      </Box>
                      <Text fontSize="sm" color="gray.600" textAlign="center">
                        {design.description}
                      </Text>
                    </VStack>
                  </CardBody>
                </Card>
              ))}
            </Flex>
            <IconButton
              aria-label="Next design"
              icon={<ChevronRightIcon boxSize={6} />}
              variant="ghost"
              rounded="full"
              onClick={() => scrollRail(desktopScrollRef, "right")}
            />
          </Flex>
        </Box>

        {/* Mobile: Horizontal scroll */}
        <Box display={{ base: "block", md: "none" }}>
          <Flex
            ref={mobileScrollRef}
            overflowX="auto"
            pb={4}
            px={0.1}
            pr={10}
            gap={2.5}
            scrollSnapType="x mandatory"
            sx={{
              "&::-webkit-scrollbar": {
                height: "6px",
              },
              "&::-webkit-scrollbar-track": {
                background: "gray.100",
                borderRadius: "full",
              },
              "&::-webkit-scrollbar-thumb": {
                background: "brand.300",
                borderRadius: "full",
              },
              "&::-webkit-scrollbar-thumb:hover": {
                background: "brand.400",
              },
              scrollbarWidth: "thin",
            }}
          >
            {designs.map((design) => (
              <Card
                key={design.id}
                cursor="pointer"
                border="2px solid"
                borderColor={
                  selectedDesign === design.id ? "brand.500" : "gray.200"
                }
                bg={selectedDesign === design.id ? "brand.50" : "white"}
                onClick={() => onDesignChange(design.id)}
                transition="all 0.2s"
                _hover={{ shadow: "md" }}
                minW="calc(50vw)"
                maxW="283px"
                flexShrink={0}
                scrollSnapAlign="start"
              >
                <CardHeader pb={1} px={3} pt={3}>
                  <Radio value={design.id} colorScheme="brand">
                    <Text fontWeight="bold" color="brand.600" fontSize="sm">
                      {design.name}
                    </Text>
                  </Radio>
                </CardHeader>
                <CardBody pt={1} px={3} pb={3}>
                  <VStack spacing={2} align="stretch">
                    <Box
                      h="420px"
                      bg="gray.50"
                      rounded="md"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      position="relative"
                      overflow="hidden"
                    >
                      <WeddingInvitation
                        wedding={sampleWedding}
                        design={design.id}
                        showRSVP={false}
                        showPortalLink={false}
                        showShareLink={false}
                        isPreview={true}
                      />
                    </Box>
                    <Text
                      fontSize="xs"
                      color="gray.600"
                      textAlign="center"
                      lineHeight="1.5"
                      px={1}
                    >
                      {design.description}
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </Flex>
        </Box>
      </Box>
    </RadioGroup>
  );
};

export default InvitationDesignSelector;
