import {
    Card,
    CardBody,
    VStack,
    HStack,
    Avatar,
    Box,
    Text,
} from "@chakra-ui/react";

export default function TestimonialCard({ testimonial }) {
    return (
        <Card
            shadow={{ base: "md", md: "lg" }}
            rounded="xl"
            _hover={{
                transform: "translateY(-4px)",
                shadow: "xl",
            }}
            transition="all 0.3s ease"
            cursor="pointer"
        >
            <CardBody p={{ base: 5, md: 6 }}>
                <VStack spacing={{ base: 3, md: 4 }} align="start">
                    <HStack spacing={{ base: 3, md: 4 }}>
                        <Avatar
                            name={testimonial.name}
                            src={testimonial.avatar}
                            size={{ base: "md", md: "lg" }}
                            border="3px solid"
                            borderColor="gold.300"
                        />
                        <Box>
                            <Text
                                fontWeight="bold"
                                fontSize={{ base: "md", md: "lg" }}
                                color="brand.600"
                            >
                                {testimonial.name}
                            </Text>
                            <Text fontSize={{ base: "sm", md: "md" }} color="gray.500">
                                {testimonial.role}
                            </Text>
                        </Box>
                    </HStack>
                    <Text
                        fontStyle="italic"
                        fontSize={{ base: "md", md: "lg" }}
                        color="gray.700"
                        lineHeight={1.6}
                    >
                        "{testimonial.content}"
                    </Text>
                </VStack>
            </CardBody>
        </Card>
    );
}
