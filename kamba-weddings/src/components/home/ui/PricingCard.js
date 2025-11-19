import {
    Card,
    CardBody,
    VStack,
    HStack,
    Flex,
    Heading,
    Text,
    Icon,
    Button,
    Box,
} from "@chakra-ui/react";
import { CheckIcon } from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";

export default function PricingCard({ plan }) {
    return (
        <Card
            shadow={{ base: "lg", md: "xl" }}
            rounded="2xl"
            position="relative"
            overflow="hidden"
            border="2px solid"
            borderColor={plan.popular ? `${plan.colorScheme}.400` : "gray.200"}
            _hover={{
                transform: "translateY(-8px)",
                shadow: "2xl",
                borderColor: `${plan.colorScheme}.500`,
            }}
            transition="all 0.4s ease"
            cursor="pointer"
        >
            {plan.popular && (
                <Box
                    position="absolute"
                    top="0"
                    left="50%"
                    transform="translateX(-50%)"
                    bg={`${plan.colorScheme}.500`}
                    color="white"
                    px={4}
                    py={1}
                    borderRadius="0 0 10px 10px"
                    fontSize="sm"
                    fontWeight="bold"
                    zIndex={1}
                >
                    MOST POPULAR
                </Box>
            )}

            <CardBody
                p={{ base: 6, md: 8 }}
                pt={plan.popular ? 12 : { base: 6, md: 8 }}
            >
                <VStack spacing={{ base: 4, md: 6 }} align="stretch">
                    <VStack spacing={{ base: 2, md: 3 }} textAlign="center">
                        <Flex
                            w={16}
                            h={16}
                            align="center"
                            justify="center"
                            color="white"
                            rounded="full"
                            bg={`${plan.colorScheme}.500`}
                            mb={2}
                            mt={2}
                            mx="auto"
                            _groupHover={{ bg: `${plan.colorScheme}.600` }}
                            transition="all 0.3s ease"
                        >
                            <Icon as={plan.icon} boxSize={8} />
                        </Flex>

                        <Heading
                            fontSize={{ base: "xl", md: "2xl" }}
                            color={`${plan.colorScheme}.600`}
                            fontWeight="bold"
                        >
                            {plan.name}
                        </Heading>

                        <Text
                            fontSize={{ base: "3xl", md: "4xl" }}
                            fontWeight="bold"
                            color="gray.900"
                            lineHeight={1}
                        >
                            {plan.price}
                        </Text>

                        <Text
                            color="gray.600"
                            fontSize={{ base: "sm", md: "md" }}
                            textAlign="center"
                            lineHeight={1.5}
                        >
                            {plan.description}
                        </Text>
                    </VStack>

                    <VStack spacing={3} align="stretch">
                        {plan.features.map((feature, index) => (
                            <HStack key={index} spacing={3}>
                                <Icon
                                    as={CheckIcon}
                                    color={`${plan.colorScheme}.500`}
                                    boxSize={5}
                                    flexShrink={0}
                                />
                                <Text
                                    fontSize={{ base: "sm", md: "md" }}
                                    color="gray.700"
                                    lineHeight={1.5}
                                >
                                    {feature}
                                </Text>
                            </HStack>
                        ))}
                    </VStack>

                    <Button
                        as={RouterLink}
                        to="/register"
                        colorScheme={plan.colorScheme}
                        size={{ base: "md", md: "lg" }}
                        fontSize={{ base: "md", md: "lg" }}
                        py={{ base: 6, md: 7 }}
                        mt={{ base: 4, md: 6 }}
                        variant={plan.popular ? "solid" : "outline"}
                        _hover={{
                            transform: "translateY(-2px)",
                            shadow: "lg",
                        }}
                        transition="all 0.3s ease"
                    >
                        Get Started
                    </Button>
                </VStack>
            </CardBody>
        </Card>
    );
}
