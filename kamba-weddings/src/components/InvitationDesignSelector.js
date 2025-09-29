import {
  Box,
  Card,
  CardBody,
  CardHeader,
  VStack,
  Text,
  Radio,
  RadioGroup,
  Flex,
} from "@chakra-ui/react";
import WeddingInvitation from "./WeddingInvitation";

const designs = [
  {
    id: "classic",
    name: "Classic Garden",
    description: "Elegant watercolor elements with gold accents and classic typography",
  },
  {
    id: "modern",
    name: "Modern Minimal",
    description: "Clean lines, minimalist typography, and contemporary design",
  },
  {
    id: "elegant",
    name: "Elegant Traditional",
    description: "Ornate decorations, gold borders, and classic serif fonts",
  },
  {
    id: "floral",
    name: "Romantic Floral",
    description: "Soft pink and peach florals with delicate botanical elements",
  },
  {
    id: "geometric",
    name: "Geometric Chic",
    description: "Bold geometric patterns with teal and copper accents",
  },
  {
    id: "vintage",
    name: "Vintage Classic",
    description: "Traditional vintage styling with ornate borders and typography",
  },
  {
    id: "watercolor",
    name: "Watercolor Dreams",
    description: "Artistic watercolor splashes in blue, purple, and pink hues",
  },
  {
    id: "boho",
    name: "Bohemian Spirit",
    description: "Free-spirited boho design with macrame and desert elements",
  },
  {
    id: "artdeco",
    name: "Art Deco Glam",
    description: "1920s glamour with gold geometric patterns on black background",
  },
  {
    id: "rustic",
    name: "Rustic Country",
    description: "Wood grain textures with pine branches and wildflower accents",
  },
  {
    id: "marble",
    name: "Marble Elegance",
    description: "Luxurious white marble texture with rose gold foil lettering",
  },
  {
    id: "sunset",
    name: "Golden Sunset",
    description: "Warm gradient sunset colors with silhouette mountain landscape",
  },
  {
    id: "botanical",
    name: "Botanical Garden",
    description: "Lush green botanical illustrations with eucalyptus and fern details",
  },
  {
    id: "celestial",
    name: "Celestial Night",
    description: "Deep navy background with gold constellation patterns and moon phases",
  },
  {
    id: "tropical",
    name: "Tropical Paradise",
    description: "Vibrant tropical leaves and exotic flowers in coral and turquoise",
  },
];

const InvitationDesignSelector = ({ selectedDesign, onDesignChange }) => {
  const sampleWedding = {
    couple: "Alice & John",
    date: "2024-06-15",
    time: "14:30",
    venue: "Garden Hall",
    address: "123 Main St",
  };

  return (
    <RadioGroup value={selectedDesign} onChange={onDesignChange}>
      <Box>
        {/* Desktop: Horizontal scroll layout */}
        <Box display={{ base: "none", md: "block" }}>
          <Flex
            overflowX="auto"
            pb={4}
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
                      h="320px"
                      bg="gray.50"
                      rounded="md"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      position="relative"
                      overflow="hidden"
                    >
                      <Box transform="scale(0.45)" transformOrigin="center">
                        <WeddingInvitation
                          wedding={sampleWedding}
                          design={design.id}
                          showRSVP={false}
                          showPortalLink={false}
                          showShareLink={false}
                          isPreview={true}
                        />
                      </Box>
                    </Box>
                    <Text fontSize="sm" color="gray.600" textAlign="center">
                      {design.description}
                    </Text>
                  </VStack>
                </CardBody>
              </Card>
            ))}
          </Flex>
        </Box>

        {/* Mobile: Horizontal scroll */}
        <Box display={{ base: "block", md: "none" }}>
          <Flex
            overflowX="auto"
            pb={4}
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
                minW="280px"
                maxW="280px"
                mr={index < designs.length - 1 ? 4 : 0}
                flexShrink={0}
              >
                <CardHeader pb={2}>
                  <Radio value={design.id} colorScheme="brand">
                    <Text fontWeight="bold" color="brand.600" fontSize="sm">
                      {design.name}
                    </Text>
                  </Radio>
                </CardHeader>
                <CardBody pt={0}>
                  <VStack spacing={3} align="stretch">
                    <Box
                      h="410px"
                      bg="gray.50"
                      rounded="md"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                      position="relative"
                      overflow="hidden"
                    >
                      <Box transform="scale(0.7)" transformOrigin="center">
                        <WeddingInvitation
                          wedding={sampleWedding}
                          design={design.id}
                          showRSVP={false}
                          showPortalLink={false}
                          showShareLink={false}
                          isPreview={true}
                        />
                      </Box>
                    </Box>
                    <Text
                      fontSize="xs"
                      color="gray.600"
                      textAlign="center"
                      lineHeight="short"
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
