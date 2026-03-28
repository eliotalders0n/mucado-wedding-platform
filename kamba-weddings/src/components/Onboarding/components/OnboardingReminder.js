import {
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Button,
  CloseButton,
  Box,
  Stack,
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
      borderRadius="2xl"
      mb={6}
      px={{ base: 4, md: 5 }}
      py={{ base: 4, md: 5 }}
      alignItems="stretch"
    >
      <Stack
        direction={{ base: 'column', md: 'row' }}
        spacing={{ base: 4, md: 5 }}
        align={{ base: 'stretch', md: 'center' }}
        w="full"
      >
        <Stack direction="row" spacing={3} align="flex-start" flex="1">
          <AlertIcon mt={1} />
          <Box minW={0}>
            <AlertTitle fontSize={{ base: 'lg', md: 'md' }} mb={1}>
              Complete your profile
            </AlertTitle>
            <AlertDescription display="block" lineHeight="1.7">
              You skipped: {incompleteNames}. Complete your setup to unlock all features.
            </AlertDescription>
          </Box>
        </Stack>

        <Stack
          direction={{ base: 'column', sm: 'row' }}
          spacing={2}
          w={{ base: 'full', md: 'auto' }}
          align={{ base: 'stretch', sm: 'center' }}
        >
          <Button
            size="sm"
            colorScheme="blue"
            onClick={onCompleteClick}
            w={{ base: 'full', sm: 'auto' }}
          >
            Complete Now
          </Button>
          <CloseButton
            onClick={() => setIsDismissed(true)}
            alignSelf={{ base: 'flex-end', sm: 'center' }}
          />
        </Stack>
      </Stack>
    </Alert>
  );
};

export default OnboardingReminder;
