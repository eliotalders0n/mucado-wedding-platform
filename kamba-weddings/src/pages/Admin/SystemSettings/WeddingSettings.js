import {
  VStack,
  HStack,
  SimpleGrid,
  FormControl,
  FormLabel,
  Select,
  Switch,
  Text,
  Divider,
  NumberInput,
  NumberInputField,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
} from "@chakra-ui/react";

const WeddingSettings = ({ settings, updateSetting }) => {
  return (
    <VStack spacing={6} align="stretch">
      <Text fontSize="md" fontWeight="600">
        Default Wedding Portal Settings
      </Text>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <FormControl isRequired>
          <FormLabel fontWeight="600">Default Region</FormLabel>
          <Select
            value={settings.defaultRegion}
            onChange={(e) => updateSetting("wedding", "defaultRegion", e.target.value)}
          >
            <option value="inland">Inland (Lusaka)</option>
            <option value="coastal">Coastal (Siavonga)</option>
            <option value="premium">Premium (Livingstone)</option>
          </Select>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Default pricing region for new weddings
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Max Guests Per Wedding</FormLabel>
          <NumberInput
            value={settings.maxGuestsPerWedding}
            onChange={(value) => updateSetting("wedding", "maxGuestsPerWedding", parseInt(value) || 1000)}
            min={50}
            max={5000}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Range: 50-5000 guests
          </Text>
        </FormControl>
      </SimpleGrid>

      <FormControl>
        <FormLabel fontWeight="600">Default Seasonality Factor (%)</FormLabel>
        <Slider
          value={settings.defaultSeasonalityFactor}
          onChange={(value) => updateSetting("wedding", "defaultSeasonalityFactor", value)}
          min={0}
          max={50}
          step={5}
          colorScheme="blue"
          mt={8}
          mb={2}
        >
          <SliderMark value={0} fontSize="xs" mt={2}>
            0%
          </SliderMark>
          <SliderMark value={25} fontSize="xs" mt={2} ml={-2}>
            25%
          </SliderMark>
          <SliderMark value={50} fontSize="xs" mt={2} ml={-4}>
            50%
          </SliderMark>
          <SliderMark
            value={settings.defaultSeasonalityFactor}
            textAlign="center"
            bg="blue.500"
            color="white"
            mt="-10"
            ml="-5"
            w="10"
            fontSize="sm"
            borderRadius="md"
          >
            {settings.defaultSeasonalityFactor}%
          </SliderMark>
          <SliderTrack>
            <SliderFilledTrack />
          </SliderTrack>
          <SliderThumb />
        </Slider>
        <Text fontSize="xs" color="gray.600" mt={4}>
          Peak season pricing adjustment for business projections
        </Text>
      </FormControl>

      <Divider />

      <VStack spacing={4} align="stretch">
        <Text fontSize="md" fontWeight="600">
          New Wedding Defaults
        </Text>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="default-portal" mb={0}>
                Enable Guest Portal
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Guest portal enabled by default for new weddings
              </Text>
            </VStack>
            <Switch
              id="default-portal"
              isChecked={settings.defaultPortalEnabled}
              onChange={(e) => updateSetting("wedding", "defaultPortalEnabled", e.target.checked)}
              colorScheme="blue"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="default-uploads" mb={0}>
                Allow Photo Uploads
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Photo uploads enabled by default
              </Text>
            </VStack>
            <Switch
              id="default-uploads"
              isChecked={settings.defaultPhotoUploads}
              onChange={(e) => updateSetting("wedding", "defaultPhotoUploads", e.target.checked)}
              colorScheme="green"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="default-viewing" mb={0}>
                Allow Photo Viewing
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Photo viewing enabled by default
              </Text>
            </VStack>
            <Switch
              id="default-viewing"
              isChecked={settings.defaultPhotoViewing}
              onChange={(e) => updateSetting("wedding", "defaultPhotoViewing", e.target.checked)}
              colorScheme="green"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="default-code" mb={0}>
                Require Guest Access Code
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Access code required by default
              </Text>
            </VStack>
            <Switch
              id="default-code"
              isChecked={settings.defaultGuestCodeRequired}
              onChange={(e) => updateSetting("wedding", "defaultGuestCodeRequired", e.target.checked)}
              colorScheme="orange"
            />
          </HStack>
        </FormControl>
      </VStack>
    </VStack>
  );
};

export default WeddingSettings;
