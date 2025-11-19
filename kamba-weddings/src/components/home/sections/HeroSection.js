import {
    Box,
    Button,
    Container,
    Flex,
    Heading,
    Stack,
    Text,
    Card,
    CardBody,
    VStack,
    HStack,
    Badge,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import heroImage from "../../../assets/jd-mason-kYyfmqXGIAg-unsplash.jpg";

export default function HeroSection() {
    return (
        <Box
            position="relative"
            overflow="hidden"
            bgImage={`url(${heroImage})`}
            bgPosition="center"
            bgRepeat="no-repeat"
            bgSize="cover"
            _before={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bg: "linear-gradient(135deg, rgba(251, 207, 232, 0.6), rgba(253, 224, 239, 0.65), rgba(255, 237, 213, 0.6), rgba(254, 240, 138, 0.65))",
                zIndex: 0,
            }}
            _after={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bgImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 20 Q 35 10, 40 20 T 50 20 Q 45 30, 40 40 T 30 50 Q 25 40, 20 40 T 10 20 Q 15 10, 20 20 T 30 20' fill='%23FFD700' opacity='0.03'/%3E%3C/svg%3E")`,
                opacity: 0.4,
                zIndex: 1,
            }}
        >
            <Container maxW={"7xl"} px={{ base: 4, md: 8 }} position="relative" zIndex={2}>
                <Stack
                    align={"center"}
                    spacing={{ base: 6, md: 10 }}
                    py={{ base: 12, md: 20, lg: 28 }}
                    direction={{ base: "column", lg: "row" }}
                    minH={{ base: "auto", md: "80vh" }}
                >
                    <Stack
                        flex={1}
                        spacing={{ base: 4, md: 6, lg: 10 }}
                        textAlign={{ base: "center", lg: "left" }}
                        order={{ base: 2, lg: 1 }}
                    >
                        <Heading
                            lineHeight={1.1}
                            fontWeight={600}
                            fontSize={{
                                base: "2xl",
                                sm: "3xl",
                                md: "4xl",
                                lg: "5xl",
                                xl: "6xl",
                            }}
                        >
                            <Text
                                as={"span"}
                                position={"relative"}
                                _after={{
                                    content: "''",
                                    width: "full",
                                    height: "30%",
                                    position: "absolute",
                                    bottom: 1,
                                    left: 0,
                                    bg: "gold.400",
                                    zIndex: -1,
                                }}
                            >
                                Kamba Weddings
                            </Text>
                            <br />
                            <Text
                                as={"span"}
                                color={"brand.500"}
                                fontSize={{
                                    base: "xl",
                                    sm: "2xl",
                                    md: "3xl",
                                    lg: "4xl",
                                    xl: "5xl",
                                }}
                            >
                                Your Digital Wedding Planner
                            </Text>
                        </Heading>
                        <Text
                            color={"blackAlpha.800"}
                            fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                            maxW={{ base: "full", lg: "90%" }}
                            lineHeight={1.6}
                        >
                            The premier digital-first wedding experience in Zambia. Expert
                            bridal styling meets our revolutionary guest portal technology for
                            unforgettable celebrations.
                        </Text>
                        <Stack
                            spacing={{ base: 3, sm: 4 }}
                            direction={{ base: "column", sm: "row" }}
                            pt={{ base: 2, md: 4 }}
                            justify={{ base: "center", lg: "flex-start" }}
                        >
                            <Button
                                as={RouterLink}
                                to="/register"
                                rounded={"full"}
                                size={{ base: "md", md: "lg" }}
                                px={{ base: 8, md: 10 }}
                                py={{ base: 6, md: 7 }}
                                fontSize={{ base: "md", md: "lg" }}
                                colorScheme={"gold"}
                                shadow="lg"
                                _hover={{ transform: "translateY(-2px)", shadow: "xl" }}
                                transition="all 0.3s ease"
                            >
                                Start Planning
                            </Button>
                        </Stack>
                    </Stack>
                    <Flex
                        flex={1}
                        justify={"center"}
                        align={"center"}
                        position={"relative"}
                        w={"full"}
                        order={{ base: 1, lg: 2 }}
                        mb={{ base: 4, lg: 0 }}
                    >
                        <Card
                            shadow={{ base: "lg", md: "2xl" }}
                            rounded="2xl"
                            w={{ base: "full", sm: "400px", md: "450px" }}
                            maxW="90%"
                        >
                            <CardBody p={{ base: 4, md: 6 }}>
                                <VStack spacing={{ base: 3, md: 4 }}>
                                    <Heading
                                        size={{ base: "sm", md: "md" }}
                                        color="brand.600"
                                        textAlign="center"
                                    >
                                        Plan Your Perfect Day
                                    </Heading>
                                    <Box
                                        w="full"
                                        p={{ base: 3, md: 4 }}
                                        bg="gray.50"
                                        rounded="lg"
                                        _hover={{ bg: "gray.100" }}
                                        transition="all 0.2s ease"
                                    >
                                        <HStack justify="space-between" mb={1}>
                                            <Text
                                                fontWeight="bold"
                                                fontSize={{ base: "sm", md: "md" }}
                                            >
                                                Tasks
                                            </Text>
                                            <Badge
                                                colorScheme="green"
                                                fontSize={{ base: "xs", md: "sm" }}
                                            >
                                                3/10 Done
                                            </Badge>
                                        </HStack>
                                        <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                                            Book venue, photographer...
                                        </Text>
                                    </Box>
                                    <Box
                                        w="full"
                                        p={{ base: 3, md: 4 }}
                                        bg="gray.50"
                                        rounded="lg"
                                        _hover={{ bg: "gray.100" }}
                                        transition="all 0.2s ease"
                                    >
                                        <HStack justify="space-between" mb={1}>
                                            <Text
                                                fontWeight="bold"
                                                fontSize={{ base: "sm", md: "md" }}
                                            >
                                                Budget
                                            </Text>
                                            <Text
                                                color="green.500"
                                                fontWeight="bold"
                                                fontSize={{ base: "sm", md: "md" }}
                                            >
                                                K12,500 Left
                                            </Text>
                                        </HStack>
                                        <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                                            Venue, Catering, Dress...
                                        </Text>
                                    </Box>
                                    <Box
                                        w="full"
                                        p={{ base: 3, md: 4 }}
                                        bg="gray.50"
                                        rounded="lg"
                                        _hover={{ bg: "gray.100" }}
                                        transition="all 0.2s ease"
                                    >
                                        <HStack justify="space-between" mb={1}>
                                            <Text
                                                fontWeight="bold"
                                                fontSize={{ base: "sm", md: "md" }}
                                            >
                                                Guests
                                            </Text>
                                            <Badge
                                                colorScheme="blue"
                                                fontSize={{ base: "xs", md: "sm" }}
                                            >
                                                120 Attending
                                            </Badge>
                                        </HStack>
                                        <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                                            80% Responded
                                        </Text>
                                    </Box>
                                </VStack>
                            </CardBody>
                        </Card>
                    </Flex>
                </Stack>
            </Container>
        </Box>
    );
}
