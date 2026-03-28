import {
  VStack,
  HStack,
  SimpleGrid,
  FormControl,
  FormLabel,
  Select,
  Switch,
  Text,
  Input,
  NumberInput,
  NumberInputField,
  Alert,
  AlertIcon,
  Button,
  useToast,
  Box,
} from "@chakra-ui/react";
import { useRef } from "react";
const BackupSettings = ({ backupSettings, allSettings, updateSetting, formatDate }) => {
  const toast = useToast();
  const fileInputRef = useRef(null);

  const handleBackup = () => {
    try {
      if (!allSettings || Object.keys(allSettings).length === 0) {
        toast({
          title: "No data to backup",
          description: "There are no system settings to backup.",
          status: "warning",
          duration: 5000,
          isClosable: true,
        });
        return;
      }

      // Backup all system settings
      const backupData = JSON.stringify(allSettings, null, 2);
      const blob = new Blob([backupData], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `mucado-system-settings-backup-${new Date().toISOString()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast({
        title: "Backup successful",
        description: "Your system settings have been backed up to your hard drive.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Backup error:", error);
      toast({
        title: "Backup failed",
        description: error.message || "There was an error backing up your system settings.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    }
  };

  const handleRestore = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);

          // Validate that the data has the expected structure
          if (!data || typeof data !== 'object') {
            throw new Error("Invalid backup file format");
          }

          // Check if the backup has the expected categories
          const expectedCategories = ['general', 'security', 'wedding', 'moderation', 'backup'];
          const dataCategories = Object.keys(data);
          const hasValidCategories = expectedCategories.some(cat => dataCategories.includes(cat));

          if (!hasValidCategories) {
            throw new Error("Backup file does not contain valid system settings");
          }

          // Count how many settings will be restored
          let settingsCount = 0;
          const restoredCategories = [];

          // Apply the restored settings
          Object.keys(data).forEach((category) => {
            if (data[category] && typeof data[category] === 'object') {
              restoredCategories.push(category);
              Object.keys(data[category]).forEach((key) => {
                updateSetting(category, key, data[category][key]);
                settingsCount++;
              });
            }
          });

          toast({
            title: "Settings Loaded from Backup",
            description: `Restored ${settingsCount} settings across ${restoredCategories.length} categories. Click "Save Changes" to apply.`,
            status: "success",
            duration: 8000,
            isClosable: true,
          });

          // Reset file input
          event.target.value = '';
        } catch (error) {
          console.error("Restore error:", error);
          toast({
            title: "Error reading file",
            description: error.message || "The selected file is not a valid backup.",
            status: "error",
            duration: 5000,
            isClosable: true,
          });
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <VStack spacing={6} align="stretch">
      <Alert status="info">
        <AlertIcon />
        <Text fontSize="sm">
          Regular backups ensure your data is safe. Configure automatic backup
          settings below or perform a manual backup.
        </Text>
      </Alert>

      <Box>
        <Text fontSize="lg" fontWeight="600" mb={4}>
          Manual Backup & Restore
        </Text>
        <HStack spacing={4}>
          <Button colorScheme="blue" onClick={handleBackup}>
            Backup to Hard Drive
          </Button>
          <Button colorScheme="green" onClick={handleRestore}>
            Restore from Local Backup
          </Button>
          <Input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            hidden
            accept=".json"
          />
        </HStack>
      </Box>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
        <FormControl isRequired>
          <FormLabel fontWeight="600">Backup Frequency</FormLabel>
          <Select
            value={backupSettings.backupFrequency}
            onChange={(e) =>
              updateSetting("backup", "backupFrequency", e.target.value)
            }
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </Select>
          <Text fontSize="xs" color="gray.600" mt={1}>
            How often automatic backups are created
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Retention Period (days)</FormLabel>
          <NumberInput
            value={backupSettings.retentionPeriod}
            onChange={(value) =>
              updateSetting("backup", "retentionPeriod", parseInt(value) || 30)
            }
            min={7}
            max={365}
          >
            <NumberInputField />
          </NumberInput>
          <Text fontSize="xs" color="gray.600" mt={1}>
            How long backups are kept (7-365 days)
          </Text>
        </FormControl>

        <FormControl isRequired>
          <FormLabel fontWeight="600">Backup Location</FormLabel>
          <Select
            value={backupSettings.backupLocation}
            onChange={(e) =>
              updateSetting("backup", "backupLocation", e.target.value)
            }
          >
            <option value="cloud">Cloud Storage</option>
            <option value="local">Local Storage</option>
            <option value="both">Both</option>
          </Select>
          <Text fontSize="xs" color="gray.600" mt={1}>
            Where backup files are stored
          </Text>
        </FormControl>

        <FormControl>
          <FormLabel fontWeight="600">Last Backup</FormLabel>
          <Input
            value={formatDate(backupSettings.lastBackup)}
            isReadOnly
            bg="gray.50"
          />
          <Text fontSize="xs" color="gray.600" mt={1}>
            Most recent successful backup
          </Text>
        </FormControl>
      </SimpleGrid>

      <FormControl>
        <HStack justify="space-between">
          <VStack align="start" spacing={1}>
            <FormLabel htmlFor="auto-backup" mb={0}>
              Enable Automatic Backups
            </FormLabel>
            <Text fontSize="sm" color="gray.600">
              Automatically backup system data based on frequency setting
            </Text>
          </VStack>
          <Switch
            id="auto-backup"
            isChecked={backupSettings.autoBackupEnabled}
            onChange={(e) =>
              updateSetting("backup", "autoBackupEnabled", e.target.checked)
            }
            colorScheme="blue"
          />
        </HStack>
      </FormControl>

      <Alert status="info" mt={4}>
        <AlertIcon />
        <VStack align="start" spacing={2}>
          <Text fontSize="sm" fontWeight="600">
            How Backup & Restore Works:
          </Text>
          <Text fontSize="sm">
            • <strong>Backup:</strong> Downloads all current system settings as a JSON file to your device
          </Text>
          <Text fontSize="sm">
            • <strong>Restore:</strong> Loads settings from a backup file. You must click "Save Changes" at the top to apply them
          </Text>
          <Text fontSize="sm" color="orange.600">
            ⚠️ Restoring will overwrite current settings once you save
          </Text>
        </VStack>
      </Alert>
    </VStack>
  );
};

export default BackupSettings;
