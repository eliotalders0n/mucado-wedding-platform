import {
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Button,
  HStack,
  CloseButton,
  Box
} from '@chakra-ui/react';
import { useState } from 'react';

const OnboardingReminder = ({ incompleteSteps = [], onCompleteClick }) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed || incompleteSteps.length === 0) {
    return null;
  }

  const stepNames = {
    profileBasics: 'Profile',
    businessInfo: 'Business Info',
    services: 'Services',
    portfolio: 'Portfolio'
  };

  const incompleteNames = incompleteSteps
    .map(s => stepNames[s] || s)
    .join(', ');

  return (
    <Alert
      status="info"
      variant="subtle"
      borderRadius="lg"
      mb={6}
      py={4}
    >
      <AlertIcon />
      <Box flex="1">
        <AlertTitle>Complete your profile</AlertTitle>
        <AlertDescription display="block">
          You skipped: {incompleteNames}. Complete your setup to unlock all features.
        </AlertDescription>
      </Box>
      <HStack spacing={2}>
        <Button
          size="sm"
          colorScheme="blue"
          onClick={onCompleteClick}
        >
          Complete Now
        </Button>
        <CloseButton
          onClick={() => setIsDismissed(true)}
          alignSelf="flex-start"
        />
      </HStack>
    </Alert>
  );
};

export default OnboardingReminder;
