import {
  Box,
  Container,
  SimpleGrid,
  Stack,
  Text,
  Flex,
  Tag,
  useColorModeValue,
} from "@chakra-ui/react";

export default function Footer() {
  return (
    <Box
      bg={useColorModeValue("gray.50", "gray.900")}
      color={useColorModeValue("gray.700", "gray.200")}
    >
      <Container as={Stack} maxW={"6xl"} py={10}>
        <SimpleGrid
          templateColumns={{ sm: "1fr 1fr", md: "2fr 1fr 1fr 2fr" }}
          spacing={8}
        >
          <Stack spacing={6}>
            <Box>
              <Text
                fontFamily={"heading"}
                fontSize={"lg"}
                fontWeight={"bold"}
                color={"brand.500"}
              >
                Kamba Weddings
              </Text>
              <Text fontSize={"sm"} color={"gold.500"}>
                Designs that speak
              </Text>
            </Box>
            <Text fontSize={"sm"}>
              Creating the premier digital-first wedding experience in Zambia,
              combining expert bridal styling with cutting-edge technology.
            </Text>
          </Stack>
          <Stack align={"flex-start"}>
            <Text fontWeight={"500"}>Services</Text>
            <Box as="a" href={"#"}>
              Bridal Styling
            </Box>
            <Box as="a" href={"#"}>
              Wedding Gowns
            </Box>
            <Box as="a" href={"#"}>
              Makeup & Hair
            </Box>
            <Box as="a" href={"#"}>
              Nails & Beauty
            </Box>
          </Stack>
          <Stack align={"flex-start"}>
            <Text fontWeight={"500"}>Planning</Text>
            <Box as="a" href={"#"}>
              Wedding Checklist
            </Box>
            <Box as="a" href={"#"}>
              Budget Tracker
            </Box>
            <Box as="a" href={"#"}>
              Guest Management
            </Box>
            <Box as="a" href={"#"}>
              Timeline Planning
            </Box>
          </Stack>
          <Stack align={"flex-start"}>
            <Text fontWeight={"500"}>Technology Partner</Text>
            <Stack direction={"row"} align={"center"} spacing={2}>
              <Text fontSize={"sm"}>Powered by</Text>
              <Tag size={"sm"} variant={"solid"} colorScheme={"brand"}>
                Appfusion Studio
              </Tag>
            </Stack>
            <Text fontSize={"xs"} color={"gray.500"} mb={10}>
              Digital infrastructure and automation
            </Text>
            <a href="https://kambadesigns.web.app">
              <Tag size={"sm"} variant={"solid"} colorScheme={"gold"}>
                Visit Kamba Designs
              </Tag>
            </a>
          </Stack>
        </SimpleGrid>
      </Container>

      <Box
        borderTopWidth={1}
        borderStyle={"solid"}
        borderColor={useColorModeValue("gray.200", "gray.700")}
      >
        <Container
          as={Stack}
          maxW={"6xl"}
          py={4}
          direction={{ base: "column", md: "row" }}
          spacing={4}
          justify={{ base: "center", md: "space-between" }}
          align={{ base: "center", md: "center" }}
        >
          <Text>© 2025 Kamba Weddings. All rights reserved</Text>
          <Stack direction={"row"} spacing={6}>
            <Box as="a" href={"/terms"}>
              Terms
            </Box>
            <Box as="a" href={"/privacy"}>
              Privacy
            </Box>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
