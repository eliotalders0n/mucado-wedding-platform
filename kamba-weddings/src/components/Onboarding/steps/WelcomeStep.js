import {
  VStack,
  Heading,
  Text,
  Button,
  Icon,
  Box
} from '@chakra-ui/react';
import { CheckCircleIcon } from '@chakra-ui/icons';

const WelcomeStep = ({ onNext }) => {
  const features = [
    'Plan one of MUCADO\'s tailored event types from start to finish',
    'Manage guests, budget, and timeline all in one place',
    'Share a beautiful portal with your guests',
    'Collaborate with vendors seamlessly'
  ];

  return (
    <VStack spacing={8} py={8} px={4}>
      <VStack spacing={4} textAlign="center">
        <Box
          bg="gold.500"
          p={4}
          borderRadius="full"
          mb={2}
        >
          <Icon
            as={CheckCircleIcon}
            boxSize={12}
            color="white"
          />
        </Box>

        <Heading size="xl" color="black">
          Welcome to MUCADO
        </Heading>

        <Text fontSize="lg" color="gray.600" maxW="md">
          Your focused event planning platform. Let's get you set up so your workspace matches the event you are planning.
        </Text>
      </VStack>

      <VStack spacing={3} align="start" w="full" maxW="md">
        <Text fontWeight="semibold" color="black">
          With MUCADO, you can:
        </Text>
        {features.map((feature, index) => (
          <Box key={index} display="flex" alignItems="center" gap={3}>
            <Icon as={CheckCircleIcon} color="gold.500" boxSize={5} />
            <Text color="gray.700">{feature}</Text>
          </Box>
        ))}
      </VStack>

      <Button
        size="lg"
        bg="gold.500"
        color="white"
        _hover={{ bg: 'gold.600' }}
        onClick={onNext}
        px={12}
      >
        Let's Get Started
      </Button>
    </VStack>
  );
};

export default WelcomeStep;
