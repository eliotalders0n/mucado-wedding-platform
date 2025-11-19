import {
    Box,
    Container,
    Stack,
    Heading,
    Text,
    SimpleGrid,
    VStack,
    HStack,
} from "@chakra-ui/react";
import PricingCard from "../ui/PricingCard";
import { pricingPlans } from "../data/homeData";

export default function PricingSection() {
    return (
        <Box
            bgGradient="linear(to-r, orange.50, yellow.50, orange.100)"
            py={{ base: 12, md: 20 }}
            position="relative"
            overflow="hidden"
            _before={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bgImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FFD700' opacity='0.08'%3E%3Ccircle cx='10' cy='10' r='3'/%3E%3Ccircle cx='30' cy='20' r='2'/%3E%3Ccircle cx='50' cy='15' r='3'/%3E%3Ccircle cx='70' cy='25' r='2'/%3E%3Ccircle cx='20' cy='40' r='2'/%3E%3Ccircle cx='60' cy='45' r='3'/%3E%3C/g%3E%3C/svg%3E")`,
                opacity: 0.5,
            }}
        >
            <Container maxW={"7xl"} px={{ base: 4, md: 8 }}>
                <Stack
                    spacing={{ base: 3, md: 4 }}
                    as={Container}
                    maxW={"4xl"}
                    textAlign={"center"}
                    mb={{ base: 8, md: 12 }}
                >
                    <Heading
                        fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                        color={"brand.500"}
                        fontWeight="bold"
                    >
                        Choose Your Perfect Wedding Package
                    </Heading>
                    <Text
                        color={"gray.600"}
                        fontSize={{ base: "lg", md: "xl" }}
                        lineHeight={1.6}
                        maxW="3xl"
                        mx="auto"
                    >
                        From essential planning tools to our revolutionary guest portal
                        experience, find the perfect package for your dream wedding.
                    </Text>
                </Stack>

                <SimpleGrid
                    columns={{ base: 1, md: 3 }}
                    spacing={{ base: 8, md: 6, lg: 8 }}
                    maxW="6xl"
                    mx="auto"
                >
                    {pricingPlans.map((plan) => (
                        <PricingCard key={plan.name} plan={plan} />
                    ))}
                </SimpleGrid>

                <VStack
                    spacing={{ base: 4, md: 6 }}
                    mt={{ base: 8, md: 12 }}
                    textAlign="center"
                >
                    <Text
                        fontSize={{ base: "md", md: "lg" }}
                        color="gray.600"
                        maxW="2xl"
                        mx="auto"
                        lineHeight={1.6}
                    >
                        All packages include mobile-optimized design, secure data storage,
                        and professional customer support from the Kamba Weddings team.
                    </Text>
                    <HStack spacing={{ base: 2, md: 4 }} color="gray.500" fontSize="sm">
                        <Text>✓ No setup fees</Text>
                        <Text>✓ Cancel anytime</Text>
                    </HStack>
                </VStack>
            </Container>
        </Box>
    );
}
