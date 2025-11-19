import { Stack, Flex, Icon, Text, useColorModeValue } from "@chakra-ui/react";

export default function Feature({ title, text, icon }) {
    return (
        <Stack
            p={{ base: 4, md: 6 }}
            borderWidth="1px"
            borderColor={useColorModeValue("gray.200", "gray.700")}
            rounded="xl"
            bg={useColorModeValue("white", "gray.800")}
            shadow="lg"
            align="center"
            textAlign="center"
            spacing={{ base: 3, md: 4 }}
            _hover={{
                transform: "translateY(-4px)",
                shadow: "xl",
                borderColor: "gold.300",
            }}
            transition="all 0.3s ease"
            cursor="pointer"
        >
            <Flex
                w={{ base: 12, md: 16 }}
                h={{ base: 12, md: 16 }}
                align={"center"}
                justify={"center"}
                color={"white"}
                rounded={"full"}
                bg={"gold.500"}
                mb={1}
                _groupHover={{ bg: "gold.600" }}
                transition="all 0.3s ease"
            >
                <Icon
                    as={icon}
                    w={{ base: 6, md: 8, lg: 10 }}
                    h={{ base: 6, md: 8, lg: 10 }}
                />
            </Flex>
            <Text
                fontWeight={600}
                fontSize={{ base: "md", md: "lg" }}
                color="brand.600"
            >
                {title}
            </Text>
            <Text
                color={useColorModeValue("gray.600", "gray.400")}
                fontSize={{ base: "sm", md: "md" }}
                lineHeight={1.6}
            >
                {text}
            </Text>
        </Stack>
    );
}
