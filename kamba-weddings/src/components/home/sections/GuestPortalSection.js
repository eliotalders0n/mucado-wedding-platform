import {
    Box,
    Container,
    VStack,
    HStack,
    Heading,
    Text,
    SimpleGrid,
    Icon,
    Badge,
    Button,
    Stack,
} from "@chakra-ui/react";
import {
    ViewIcon,
    TimeIcon,
    LinkIcon,
    CalendarIcon,
} from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";

export default function GuestPortalSection() {
    return (
        <Box
            py={{ base: 12, md: 16, lg: 24 }}
            position="relative"
            overflow="hidden"
        >
            <Container maxW="7xl" px={{ base: 4, md: 8 }} position="relative" zIndex={2}>
                <VStack spacing={{ base: 8, md: 12, lg: 16 }}>
                    <VStack spacing={{ base: 4, md: 6 }} textAlign="center" maxW="5xl">
                        <Badge
                            colorScheme="gold"
                            variant="solid"
                            fontSize={{ base: "sm", md: "lg" }}
                            px={{ base: 4, md: 6 }}
                            py={{ base: 1, md: 2 }}
                            rounded="full"
                        >
                            REVOLUTIONARY FEATURE
                        </Badge>
                        <Heading
                            fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                            color="brand.600"
                            fontWeight="bold"
                            lineHeight={1.1}
                        >
                            Transform Your Wedding with Our Interactive Guest Portal
                        </Heading>
                        <Text
                            fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                            color="black"
                            lineHeight={1.6}
                            maxW="4xl"
                        >
                            The most advanced wedding guest experience platform in Africa.
                            Real-time photo sharing, live updates, and instant memory
                            creation - all accessible via QR code.
                        </Text>
                    </VStack>

                    <SimpleGrid
                        columns={{ base: 1, sm: 2, lg: 4 }}
                        spacing={{ base: 6, md: 8 }}
                        w="full"
                    >
                        <VStack
                            spacing={{ base: 3, md: 4 }}
                            p={{ base: 6, md: 8 }}
                            bg="white"
                            rounded="2xl"
                            shadow="xl"
                            textAlign="center"
                            _hover={{
                                transform: "translateY(-4px)",
                                shadow: "2xl",
                            }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Box
                                bg="brand.500"
                                rounded="full"
                                p={{ base: 3, md: 4 }}
                                _hover={{ bg: "brand.600" }}
                                transition="all 0.3s ease"
                            >
                                <Icon
                                    as={ViewIcon}
                                    boxSize={{ base: 6, md: 8 }}
                                    color="white"
                                />
                            </Box>
                            <Heading
                                fontSize={{ base: "md", md: "lg" }}
                                color="brand.600"
                                fontWeight="bold"
                            >
                                Instant Photo Sharing
                            </Heading>
                            <Text
                                color="gray.600"
                                fontSize={{ base: "sm", md: "md" }}
                                lineHeight={1.6}
                            >
                                Guests upload photos instantly during your ceremony and
                                reception
                            </Text>
                            <Badge
                                colorScheme="brand"
                                variant="outline"
                                fontSize={{ base: "xs", md: "sm" }}
                            >
                                Live Gallery
                            </Badge>
                        </VStack>

                        <VStack
                            spacing={{ base: 3, md: 4 }}
                            p={{ base: 6, md: 8 }}
                            bg="white"
                            rounded="2xl"
                            shadow="xl"
                            textAlign="center"
                            _hover={{
                                transform: "translateY(-4px)",
                                shadow: "2xl",
                            }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Box
                                bg="gold.500"
                                rounded="full"
                                p={{ base: 3, md: 4 }}
                                _hover={{ bg: "gold.600" }}
                                transition="all 0.3s ease"
                            >
                                <Icon
                                    as={TimeIcon}
                                    boxSize={{ base: 6, md: 8 }}
                                    color="white"
                                />
                            </Box>
                            <Heading
                                fontSize={{ base: "md", md: "lg" }}
                                color="gold.600"
                                fontWeight="bold"
                            >
                                Real-Time Timeline
                            </Heading>
                            <Text
                                color="gray.600"
                                fontSize={{ base: "sm", md: "md" }}
                                lineHeight={1.6}
                            >
                                Live updates keep everyone informed of the celebration
                                schedule
                            </Text>
                            <Badge
                                colorScheme="gold"
                                variant="outline"
                                fontSize={{ base: "xs", md: "sm" }}
                            >
                                Live Updates
                            </Badge>
                        </VStack>

                        <VStack
                            spacing={{ base: 3, md: 4 }}
                            p={{ base: 6, md: 8 }}
                            bg="white"
                            rounded="2xl"
                            shadow="xl"
                            textAlign="center"
                            _hover={{
                                transform: "translateY(-4px)",
                                shadow: "2xl",
                            }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Box
                                bg="elegant.500"
                                rounded="full"
                                p={{ base: 3, md: 4 }}
                                _hover={{ bg: "elegant.600" }}
                                transition="all 0.3s ease"
                            >
                                <Icon
                                    as={LinkIcon}
                                    boxSize={{ base: 6, md: 8 }}
                                    color="white"
                                />
                            </Box>
                            <Heading
                                fontSize={{ base: "md", md: "lg" }}
                                color="elegant.600"
                                fontWeight="bold"
                            >
                                QR Code Access
                            </Heading>
                            <Text
                                color="gray.600"
                                fontSize={{ base: "sm", md: "md" }}
                                lineHeight={1.6}
                            >
                                Simple QR code gives instant access - no apps or downloads
                                needed
                            </Text>
                            <Badge
                                colorScheme="purple"
                                variant="outline"
                                fontSize={{ base: "xs", md: "sm" }}
                            >
                                Mobile Optimized
                            </Badge>
                        </VStack>

                        <VStack
                            spacing={{ base: 3, md: 4 }}
                            p={{ base: 6, md: 8 }}
                            bg="white"
                            rounded="2xl"
                            shadow="xl"
                            textAlign="center"
                            _hover={{
                                transform: "translateY(-4px)",
                                shadow: "2xl",
                            }}
                            transition="all 0.3s ease"
                            cursor="pointer"
                        >
                            <Box
                                bg="purple.500"
                                rounded="full"
                                p={{ base: 3, md: 4 }}
                                _hover={{ bg: "purple.600" }}
                                transition="all 0.3s ease"
                            >
                                <Icon
                                    as={CalendarIcon}
                                    boxSize={{ base: 6, md: 8 }}
                                    color="white"
                                />
                            </Box>
                            <Heading
                                fontSize={{ base: "md", md: "lg" }}
                                color="purple.600"
                                fontWeight="bold"
                            >
                                Auto-Generated Albums
                            </Heading>
                            <Text
                                color="gray.600"
                                fontSize={{ base: "sm", md: "md" }}
                                lineHeight={1.6}
                            >
                                Beautiful wedding albums created automatically from guest
                                photos
                            </Text>
                            <Badge
                                colorScheme="purple"
                                variant="outline"
                                fontSize={{ base: "xs", md: "sm" }}
                            >
                                AI Powered
                            </Badge>
                        </VStack>
                    </SimpleGrid>

                    <Stack
                        direction={{ base: "column", sm: "row" }}
                        spacing={{ base: 4, md: 6 }}
                        align="center"
                    >
                        <Button
                            as={RouterLink}
                            to="/register"
                            variant="outline"
                            colorScheme="brand"
                            size={{ base: "lg", md: "xl" }}
                            px={{ base: 8, md: 10 }}
                            py={{ base: 6, md: 8 }}
                            fontSize={{ base: "lg", md: "xl" }}
                            border="3px solid"
                            _hover={{
                                bg: "blackAlpha.900",
                                color: "white",
                                transform: "translateY(-3px)",
                            }}
                            transition="all 0.3s ease"
                            w={{ base: "full", sm: "auto" }}
                        >
                            Start Your Wedding Journey
                        </Button>
                    </Stack>
                </VStack>
            </Container>
        </Box>
    );
}
