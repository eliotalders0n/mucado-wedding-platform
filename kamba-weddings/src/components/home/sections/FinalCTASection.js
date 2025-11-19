import {
    Box,
    Button,
    Container,
    Heading,
    Stack,
    Text,
    VStack,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import ctaImage from "../../../assets/one-zone-studio-MwzvSYNccWk-unsplash.jpg";

export default function FinalCTASection() {
    return (
        <Box
            color="white"
            position="relative"
            overflow="hidden"
            bgImage={`url(${ctaImage})`}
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
                bg: "linear-gradient(135deg, rgba(219, 39, 119, 0.72), rgba(147, 51, 234, 0.7), rgba(236, 72, 153, 0.78), rgba(251, 146, 60, 0.75))",
                zIndex: 0,
            }}
            _after={{
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                bgImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='3' fill='white' opacity='0.2'/%3E%3Ccircle cx='80' cy='30' r='2' fill='white' opacity='0.3'/%3E%3Ccircle cx='40' cy='60' r='2' fill='white' opacity='0.2'/%3E%3Ccircle cx='70' cy='80' r='3' fill='white' opacity='0.2'/%3E%3Ccircle cx='30' cy='90' r='2' fill='white' opacity='0.3'/%3E%3C/svg%3E")`,
                opacity: 0.6,
                animation: "sparkle 3s ease-in-out infinite",
                zIndex: 1,
            }}
            sx={{
                '@keyframes sparkle': {
                    '0%, 100%': { opacity: 0.6 },
                    '50%': { opacity: 0.9 },
                },
            }}
        >
            <Container
                maxW={"5xl"}
                py={{ base: 12, md: 20 }}
                px={{ base: 4, md: 8 }}
                position="relative"
                zIndex={2}
            >
                <Stack
                    direction={{ base: "column", lg: "row" }}
                    spacing={{ base: 6, md: 8 }}
                    align={"center"}
                    justify={"space-between"}
                    textAlign={{ base: "center", lg: "left" }}
                >
                    <VStack
                        align={{ base: "center", lg: "start" }}
                        spacing={{ base: 3, md: 4 }}
                        flex={1}
                    >
                        <Heading
                            fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                            fontWeight="bold"
                            color="whiteAlpha.900"
                            lineHeight={1.2}
                        >
                            Ready to Plan Your Dream Wedding?
                        </Heading>
                        <Text
                            fontSize={{ base: "lg", md: "xl" }}
                            opacity={0.9}
                            lineHeight={1.6}
                            maxW={{ base: "full", lg: "90%" }}
                        >
                            Join couples who trust Kamba Weddings for their special day.
                            Start planning today and experience the future of wedding
                            celebrations.
                        </Text>
                    </VStack>
                    <Stack
                        direction={{ base: "column", sm: "row" }}
                        spacing={{ base: 3, md: 4 }}
                        w={{ base: "full", sm: "auto" }}
                        flex={{ base: "none", lg: "0 0 auto" }}
                    >
                        <Button
                            as={RouterLink}
                            to="/register"
                            colorScheme={"gold"}
                            size={{ base: "lg", md: "xl" }}
                            px={{ base: 8, md: 12 }}
                            py={{ base: 6, md: 8 }}
                            fontSize={{ base: "lg", md: "xl" }}
                            w={{ base: "full", sm: "auto" }}
                            _hover={{
                                transform: "translateY(-2px)",
                                shadow: "2xl",
                                bg: "gold.400",
                            }}
                            transition="all 0.3s ease"
                            shadow="lg"
                        >
                            Get Started Today
                        </Button>
                    </Stack>
                </Stack>
            </Container>
        </Box>
    );
}
