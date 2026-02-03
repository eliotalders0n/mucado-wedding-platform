import {
  VStack,
  Heading,
  Text,
  Button,
  Box,
  Icon,
  List,
  ListItem,
  ListIcon,
  HStack,
  Badge
} from '@chakra-ui/react';
import { CheckCircleIcon, WarningIcon } from '@chakra-ui/icons';
import { FaRocket } from 'react-icons/fa';

const CompletionStep = ({ onComplete, skippedSteps = [], plannerType }) => {
  const getStepDisplayName = (stepId) => {
    const names = {
      profileBasics: 'Profile Basics',
      businessInfo: 'Business Info',
      services: 'Services',
      portfolio: 'Portfolio'
    };
    return names[stepId] || stepId;
  };

  return (
    <VStack spacing={8} py={8} px={4}>
      <VStack spacing={4} textAlign="center">
        <Box
          bg="green.100"
          p={4}
          borderRadius="full"
          mb={2}
        >
          <Icon
            as={FaRocket}
            boxSize={12}
            color="green.500"
          />
        </Box>

        <Heading size="xl" color="black">
          You're All Set!
        </Heading>

        <Text fontSize="lg" color="gray.600" maxW="md">
          {plannerType === 'full_time'
            ? "Your professional profile is ready. Start managing your client weddings!"
            : "Your account is ready. Start planning your perfect wedding!"}
        </Text>
      </VStack>

      <Box w="full" maxW="md" bg="gray.50" p={6} borderRadius="xl">
        <Text fontWeight="semibold" color="black" mb={4}>
          Setup Summary
        </Text>

        <List spacing={3}>
          <ListItem display="flex" alignItems="center">
            <ListIcon as={CheckCircleIcon} color="green.500" />
            <Text>
              Account Type:{' '}
              <Badge colorScheme="yellow" ml={2}>
                {plannerType === 'full_time' ? 'Professional Planner' : 'Personal Planning'}
              </Badge>
            </Text>
          </ListItem>

          {skippedSteps.length > 0 ? (
            <>
              <ListItem display="flex" alignItems="center">
                <ListIcon as={WarningIcon} color="orange.500" />
                <Text color="orange.700">
                  {skippedSteps.length} step{skippedSteps.length > 1 ? 's' : ''} skipped
                </Text>
              </ListItem>

              <Box pl={8} mt={2}>
                <Text fontSize="sm" color="gray.600" mb={2}>
                  You can complete these later:
                </Text>
                {skippedSteps.map((step) => (
                  <HStack key={step} spacing={2} fontSize="sm">
                    <Icon as={WarningIcon} color="orange.400" boxSize={3} />
                    <Text color="gray.600">{getStepDisplayName(step)}</Text>
                  </HStack>
                ))}
              </Box>
            </>
          ) : (
            <ListItem display="flex" alignItems="center">
              <ListIcon as={CheckCircleIcon} color="green.500" />
              <Text>All setup steps completed!</Text>
            </ListItem>
          )}
        </List>
      </Box>

      {plannerType === 'full_time' && (
        <Box w="full" maxW="md" bg="blue.50" p={4} borderRadius="lg">
          <Text fontSize="sm" color="blue.700">
            <strong>Next Steps:</strong> Create your first client wedding from the dashboard, or complete any skipped profile sections to make your profile more attractive to potential clients.
          </Text>
        </Box>
      )}

      {plannerType === 'one_time' && (
        <Box w="full" maxW="md" bg="blue.50" p={4} borderRadius="lg">
          <Text fontSize="sm" color="blue.700">
            <strong>Next Steps:</strong> Create your wedding from the dashboard and start adding guests, setting your budget, and planning your timeline.
          </Text>
        </Box>
      )}

      <Button
        size="lg"
        bg="gold.500"
        color="white"
        _hover={{ bg: 'gold.500Hover' }}
        onClick={onComplete}
        px={12}
        leftIcon={<Icon as={FaRocket} />}
      >
        Go to Dashboard
      </Button>
    </VStack>
  );
};

export default CompletionStep;
