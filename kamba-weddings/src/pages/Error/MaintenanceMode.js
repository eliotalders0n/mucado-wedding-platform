import {
  Box,
  Container,
  VStack,
  Heading,
  Text,
  Icon,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import { SettingsIcon, ArrowBackIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const MaintenanceMode = () => {
  const navigate = useNavigate();
  const bgColor = useColorModeValue("gray.50", "gray.900");
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <Box minH="100vh" bg={bgColor} display="flex" alignItems="center" justifyContent="center" p={4}>
      <Container maxW="2xl">
        <VStack
          spacing={8}
          align="center"
          bg={cardBg}
          p={12}
          borderRadius="xl"
          boxShadow="xl"
          textAlign="center"
        >
          <Icon
            as={SettingsIcon}
            w={24}
            h={24}
            color="orange.500"
            animation="spin 3s linear infinite"
            sx={{
              "@keyframes spin": {
                "0%": { transform: "rotate(0deg)" },
                "100%": { transform: "rotate(360deg)" },
              },
            }}
          />

          <VStack spacing={4}>
            <Heading size="xl" color="orange.600">
              System Under Maintenance
            </Heading>
            <Text fontSize="lg" color="gray.600" maxW="md">
              We're currently performing scheduled maintenance to improve your experience.
            </Text>
            <Text fontSize="md" color="gray.500">
              Please check back in a few minutes. Thank you for your patience!
            </Text>
          </VStack>

          <VStack spacing={3} pt={4}>
            <Text fontSize="sm" color="gray.400" fontWeight="600">
              Kamba Weddings
            </Text>
            <Text fontSize="xs" color="gray.400">
              Powered by Appfusion Studio
            </Text>
          </VStack>

          <Button
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
            size="sm"
            onClick={() => navigate("/")}
            colorScheme="orange"
          >
            Return to Home
          </Button>
        </VStack>
      </Container>
    </Box>
  );
};

export default MaintenanceMode;
