import {
    Box,
    Container,
    Stack,
    Heading,
    Text,
    SimpleGrid,
} from "@chakra-ui/react";
import Feature from "../ui/Feature";
import { features } from "../data/homeData";

export default function FeaturesSection() {
    return (
        <Box
            py={{ base: 12, md: 20 }}
            position="relative"
            overflow="hidden"
        >
            <Container maxW={"6xl"} px={{ base: 4, md: 8 }} position="relative" zIndex={2}>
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
                        A Complete Digital Wedding Experience
                    </Heading>
                    <Text
                        color={"gray.600"}
                        fontSize={{ base: "lg", md: "xl" }}
                        lineHeight={1.6}
                        maxW="3xl"
                        mx="auto"
                    >
                        From planning to our interactive guest portal, we revolutionize
                        every moment of your celebration.
                    </Text>
                </Stack>
                <SimpleGrid
                    columns={{ base: 1, sm: 2, lg: 4 }}
                    spacing={{ base: 6, md: 8, lg: 10 }}
                >
                    {features.map((feature) => (
                        <Feature key={feature.title} {...feature} />
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
