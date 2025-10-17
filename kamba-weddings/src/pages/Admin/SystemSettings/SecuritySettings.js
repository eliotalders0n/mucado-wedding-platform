import {
  VStack,
  HStack,
  SimpleGrid,
  FormControl,
  FormLabel,
  Switch,
  Text,
  Divider,
  NumberInput,
  NumberInputField,
} from "@chakra-ui/react";

const SecuritySettings = ({ settings, updateSetting }) => {
  return (
    <VStack spacing={6} align="stretch">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <FormControl isRequired>
          <FormLabel fontWeight="600">Password Minimum Length</FormLabel>
          <NumberInput
            value={settings.passwordMinLength}
            onChange={(value) => updateSetting("security", "passwordMinLength", parseInt(value) || 8)}
            min={6}
            max={32}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Range: 6-32 characters
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Session Timeout (minutes)</FormLabel>
          <NumberInput
            value={settings.sessionTimeout}
            onChange={(value) => updateSetting("security", "sessionTimeout", parseInt(value) || 30)}
            min={5}
            max={480}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Range: 5-480 minutes (8 hours)
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Max Login Attempts</FormLabel>
          <NumberInput
            value={settings.maxLoginAttempts}
            onChange={(value) => updateSetting("security", "maxLoginAttempts", parseInt(value) || 5)}
            min={3}
            max={10}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Range: 3-10 attempts before lockout
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Max Photos Per Wedding</FormLabel>
          <NumberInput
            value={settings.maxPhotosPerWedding}
            onChange={(value) => updateSetting("security", "maxPhotosPerWedding", parseInt(value) || 500)}
            min={50}
            max={2000}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Range: 50-2000 photos
          </Text>
        </FormControl>
      </SimpleGrid>

      <FormControl>
        <FormLabel fontWeight="600">Allowed Image Types</FormLabel>
        <HStack spacing={4} wrap="wrap">
          {["jpg", "jpeg", "png", "webp", "gif"].map((type) => (
            <HStack key={type}>
              <Switch
                isChecked={settings.allowedImageTypes.includes(type)}
                onChange={(e) => {
                  const currentTypes = settings.allowedImageTypes;
                  if (e.target.checked) {
                    updateSetting("security", "allowedImageTypes", [...currentTypes, type]);
                  } else {
                    updateSetting("security", "allowedImageTypes", currentTypes.filter((t) => t !== type));
                  }
                }}
                size="sm"
              />
              <Text fontSize="sm" textTransform="uppercase">
                {type}
              </Text>
            </HStack>
          ))}
        </HStack>
        <Text fontSize="xs" color="gray.600" mt={2}>
          Select allowed file formats for photo uploads
        </Text>
      </FormControl>

      <Divider />

      <VStack spacing={4} align="stretch">
        <Text fontSize="md" fontWeight="600">
          Security Features
        </Text>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="email-verification" mb={0}>
                Require Email Verification
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Users must verify their email before accessing the platform
              </Text>
            </VStack>
            <Switch
              id="email-verification"
              isChecked={settings.requireEmailVerification}
              onChange={(e) => updateSetting("security", "requireEmailVerification", e.target.checked)}
              colorScheme="blue"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="two-factor" mb={0}>
                Two-Factor Authentication
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Enable 2FA for additional security (Admin accounts)
              </Text>
            </VStack>
            <Switch
              id="two-factor"
              isChecked={settings.enableTwoFactor}
              onChange={(e) => updateSetting("security", "enableTwoFactor", e.target.checked)}
              colorScheme="green"
            />
          </HStack>
        </FormControl>
      </VStack>
    </VStack>
  );
};

export default SecuritySettings;
