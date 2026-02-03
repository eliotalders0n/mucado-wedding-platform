import {
  HStack,
  Box,
  Text,
  Icon,
  Progress,
  VStack
} from '@chakra-ui/react';
import { CheckIcon, WarningIcon } from '@chakra-ui/icons';

const StepIndicator = ({
  steps,
  currentStep,
  skippedSteps = [],
  showLabels = false
}) => {
  const progressPercentage = steps.length > 1
    ? Math.round((currentStep / (steps.length - 1)) * 100)
    : 100;

  return (
    <VStack spacing={3} w="full">
      {/* Progress bar */}
      <Progress
        value={progressPercentage}
        size="sm"
        colorScheme="yellow"
        w="full"
        borderRadius="full"
        bg="gray.100"
      />

      {/* Step indicators */}
      <HStack justify="space-between" w="full" px={2}>
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isSkipped = skippedSteps.includes(step.id);

          return (
            <VStack key={step.id} spacing={1} flex={1} align="center">
              <Box
                w={8}
                h={8}
                borderRadius="full"
                display="flex"
                alignItems="center"
                justifyContent="center"
                bg={
                  isCompleted
                    ? isSkipped
                      ? 'orange.400'
                      : 'gold.500'
                    : isCurrent
                    ? 'gold.500'
                    : 'gray.200'
                }
                color="white"
                fontWeight="bold"
                fontSize="sm"
                transition="all 0.2s"
              >
                {isCompleted ? (
                  isSkipped ? (
                    <Icon as={WarningIcon} boxSize={4} />
                  ) : (
                    <Icon as={CheckIcon} boxSize={4} />
                  )
                ) : (
                  index + 1
                )}
              </Box>

              {showLabels && (
                <Text
                  fontSize="xs"
                  color={isCurrent ? 'gold.500' : 'gray.500'}
                  fontWeight={isCurrent ? 'semibold' : 'normal'}
                  textAlign="center"
                  noOfLines={1}
                >
                  {step.name}
                </Text>
              )}
            </VStack>
          );
        })}
      </HStack>

      {/* Current step label */}
      <Text fontSize="sm" color="gray.600">
        Step {currentStep + 1} of {steps.length}
      </Text>
    </VStack>
  );
};

export default StepIndicator;
