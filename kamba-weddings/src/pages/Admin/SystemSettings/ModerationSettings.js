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
  Textarea,
} from "@chakra-ui/react";

const ModerationSettings = ({ settings, updateSetting }) => {
  return (
    <VStack spacing={6} align="stretch">
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <FormControl isRequired>
          <FormLabel fontWeight="600">Max Photo Reports</FormLabel>
          <NumberInput
            value={settings.maxPhotoReports}
            onChange={(value) => updateSetting("moderation", "maxPhotoReports", parseInt(value) || 3)}
            min={1}
            max={10}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Auto-flag photos after this many reports (1-10)
          </Text>
        </FormControl>
      </SimpleGrid>

      <FormControl>
        <FormLabel fontWeight="600">Auto-Flag Keywords</FormLabel>
        <Textarea
          value={settings.autoFlagKeywords.join(", ")}
          onChange={(e) =>
            updateSetting(
              "moderation",
              "autoFlagKeywords",
              e.target.value.split(", ").filter((k) => k.trim())
            )
          }
          placeholder="inappropriate, spam, offensive"
          rows={2}
        />
        <Text fontSize="xs" color="gray.600" mt={1}>
          Comma-separated keywords that trigger automatic flagging
        </Text>
      </FormControl>

      <Divider />

      <VStack spacing={4} align="stretch">
        <Text fontSize="md" fontWeight="600">
          Content Moderation
        </Text>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="auto-approve" mb={0}>
                Auto-Approve Photos
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Automatically approve uploaded photos without review
              </Text>
            </VStack>
            <Switch
              id="auto-approve"
              isChecked={settings.autoApprovePhotos}
              onChange={(e) => updateSetting("moderation", "autoApprovePhotos", e.target.checked)}
              colorScheme="green"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="require-review" mb={0}>
                Require Photo Review
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                All photos must be manually reviewed before display
              </Text>
            </VStack>
            <Switch
              id="require-review"
              isChecked={settings.requirePhotoReview}
              onChange={(e) => updateSetting("moderation", "requirePhotoReview", e.target.checked)}
              colorScheme="orange"
            />
          </HStack>
        </FormControl>

        <FormControl>
          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <FormLabel htmlFor="content-filtering" mb={0}>
                Enable Content Filtering
              </FormLabel>
              <Text fontSize="sm" color="gray.600">
                Use AI to detect inappropriate content automatically
              </Text>
            </VStack>
            <Switch
              id="content-filtering"
              isChecked={settings.enableContentFiltering}
              onChange={(e) => updateSetting("moderation", "enableContentFiltering", e.target.checked)}
              colorScheme="purple"
            />
          </HStack>
        </FormControl>
      </VStack>
    </VStack>
  );
};

export default ModerationSettings;
