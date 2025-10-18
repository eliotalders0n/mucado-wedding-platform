import {
  VStack,
  HStack,
  SimpleGrid,
  FormControl,
  FormLabel,
  Input,
  Select,
  Switch,
  Textarea,
  Divider,
  Text,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from "@chakra-ui/react";

const GeneralSettings = ({ settings, updateSetting }) => {
  return (
    <VStack spacing={6} align="stretch">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <FormControl isRequired>
          <FormLabel fontWeight="600">Site Name</FormLabel>
          <Input
            value={settings.siteName}
            onChange={(e) => updateSetting("general", "siteName", e.target.value)}
            placeholder="Platform name"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Support Email</FormLabel>
          <Input
            type="email"
            value={settings.supportEmail}
            onChange={(e) => updateSetting("general", "supportEmail", e.target.value)}
            placeholder="support@example.com"
          />
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Default User Role</FormLabel>
          <Select
            value={settings.defaultUserRole}
            onChange={(e) => updateSetting("general", "defaultUserRole", e.target.value)}
          >
            <option value="client">Client</option>
            <option value="planner">Wedding Planner</option>
            <option value="vendor">Vendor</option>
          </Select>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Max File Upload Size (MB)</FormLabel>
          <NumberInput
            value={settings.maxFileUploadSize}
            onChange={(value) => updateSetting("general", "maxFileUploadSize", parseInt(value) || 10)}
            min={1}
            max={100}
          >
            <NumberInputField />
            <NumberInputStepper>
              <NumberIncrementStepper />
              <NumberDecrementStepper />
            </NumberInputStepper>
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Maximum upload size: 1-100 MB
          </Text>
        </FormControl>
      </SimpleGrid>

      <FormControl isRequired>
        <FormLabel fontWeight="600">Site Description</FormLabel>
        <Textarea
          value={settings.siteDescription}
          onChange={(e) => updateSetting("general", "siteDescription", e.target.value)}
          placeholder="Brief description of your platform"
          rows={3}
        />
      </FormControl>

      <FormControl>
        <FormLabel fontWeight="600">Company Address</FormLabel>
        <Textarea
          value={settings.companyAddress}
          onChange={(e) => updateSetting("general", "companyAddress", e.target.value)}
          placeholder="Physical business address"
          rows={2}
        />
      </FormControl>

      <Divider />

      <VStack spacing={4} align="stretch">
        <Text fontSize="md" fontWeight="600">
          Platform Controls
        </Text>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="maintenance-mode" mb={0}>
                Maintenance Mode
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Disable user access for system maintenance
              </Text>
            </VStack>
            <Switch
              id="maintenance-mode"
              isChecked={settings.maintenanceMode}
              onChange={(e) => updateSetting("general", "maintenanceMode", e.target.checked)}
              colorScheme="orange"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="allow-registrations" mb={0}>
                Allow New Registrations
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Enable new user account creation
              </Text>
            </VStack>
            <Switch
              id="allow-registrations"
              isChecked={settings.allowRegistrations}
              onChange={(e) => updateSetting("general", "allowRegistrations", e.target.checked)}
              colorScheme="green"
            />
          </HStack>
        </FormControl>
      </VStack>
    </VStack>
  );
};

export default GeneralSettings;
