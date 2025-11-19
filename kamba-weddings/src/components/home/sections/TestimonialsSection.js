import {
    Box,
    Container,
    Stack,
    Heading,
    Text,
    SimpleGrid,
} from "@chakra-ui/react";
import TestimonialCard from "../ui/TestimonialCard";
import { testimonials } from "../data/homeData";

export default function TestimonialsSection() {
    return (
        <Box
            bgGradient="linear(to-br, rose.100, pink.100, purple.50, pink.50)"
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
                bgImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M60,30 C 50,30 45,40 45,45 C 45,50 50,55 60,60 C 70,55 75,50 75,45 C 75,40 70,30 60,30 Z' fill='%23E91E63' opacity='0.05'/%3E%3C/svg%3E")`,
                opacity: 0.4,
            }}
        >
            <Container maxW={"6xl"} px={{ base: 4, md: 8 }}>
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
                        Loved by Couples Across Zambia
                    </Heading>
                    <Text
                        fontSize={{ base: "lg", md: "xl" }}
                        color="gray.600"
                        maxW="3xl"
                        mx="auto"
                        lineHeight={1.6}
                    >
                        Real stories from couples who trusted us with their special day
                    </Text>
                </Stack>
                <SimpleGrid
                    columns={{ base: 1, md: 2, lg: 3 }}
                    spacing={{ base: 6, md: 8, lg: 10 }}
                >
                    {testimonials.map((t) => (
                        <TestimonialCard key={t.name} testimonial={t} />
                    ))}
                </SimpleGrid>
            </Container>
        </Box>
    );
}
