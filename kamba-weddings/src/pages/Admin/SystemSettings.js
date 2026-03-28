import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  Text,
  Button,
  useToast,
  useColorModeValue,
  Alert,
  AlertIcon,
  Spinner,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
} from "@chakra-ui/react";
import {
  CheckIcon,
  DownloadIcon,
  RepeatIcon,
} from "@chakra-ui/icons";
import {
  getSystemSettings,
  updateSystemSettings,
  resetSystemSettings,
} from "../../firebase/adminFirestore";
import { useAuth } from "../../contexts/AuthContext";

// Import child components
import GeneralSettings from "./SystemSettings/GeneralSettings";
import SecuritySettings from "./SystemSettings/SecuritySettings";
import WeddingSettings from "./SystemSettings/WeddingSettings";
import ModerationSettings from "./SystemSettings/ModerationSettings";
import BackupSettings from "./SystemSettings/BackupSettings";

const SystemSettings = () => {
  const toast = useToast();
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState(null);

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load system settings from Firebase
  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const loadedSettings = await getSystemSettings();
        setSettings(loadedSettings);
      } catch (error) {
        console.error("Error loading settings:", error);
        toast({
          title: "Error Loading Settings",
          description: "Could not load system settings. Using defaults.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, [toast]);

  // Save settings to Firebase
  const handleSaveSettings = async () => {
    try {
      setSaving(true);

      await updateSystemSettings(settings, currentUser?.uid);

      toast({
        title: "Settings Saved",
        description: "System settings have been updated successfully.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({
        title: "Save Failed",
        description: "Could not save settings. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setSaving(false);
    }
  };

  // Reset to defaults
  const handleResetDefaults = async () => {
    try {
      if (!window.confirm("Are you sure you want to reset all settings to defaults? This cannot be undone.")) {
        return;
      }

      setSaving(true);
      await resetSystemSettings(currentUser?.uid);

      // Reload settings from Firebase
      const loadedSettings = await getSystemSettings();
      setSettings(loadedSettings);

      toast({
        title: "Settings Reset",
        description: "Settings have been reset to defaults.",
        status: "info",
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error resetting settings:", error);
      toast({
        title: "Reset Failed",
        description: "Could not reset settings. Please try again.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setSaving(false);
    }
  };

  // Export settings
  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mucado-settings-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast({
      title: "Settings Exported",
      description: "Settings file has been downloaded.",
      status: "success",
      duration: 3000,
      isClosable: true,
    });
  };

  // Update setting helper
  const updateSetting = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  // Format date helper
  const formatDate = (date) => {
    if (!date) return "Never";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <Box
        minH="100vh"
        bg={bgColor}
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <VStack spacing={4}>
          <Spinner size="xl" color="blue.500" thickness="4px" />
          <Text fontSize="lg" color="gray.600">
            Loading system settings...
          </Text>
        </VStack>
      </Box>
    );
  }

  if (!settings) {
    return (
      <Box minH="100vh" bg={bgColor} p={6}>
        <Container maxW="7xl">
          <Alert status="error">
            <AlertIcon />
            Failed to load system settings. Please refresh the page.
          </Alert>
        </Container>
      </Box>
    );
  }

  return (
    <Box minH="100vh" bg={bgColor} p={6}>
      <Container maxW="7xl">
        <VStack spacing={6} align="stretch">
          {/* Header */}
          <HStack justify="space-between" align="center">
            <VStack align="start" spacing={1}>
              <Heading size="lg">System Settings</Heading>
              <Text color="gray.600" fontSize="sm">
                Configure global platform settings and preferences
              </Text>
            </VStack>
            <HStack spacing={3}>
              <Button
                leftIcon={<DownloadIcon />}
                variant="outline"
                size="sm"
                onClick={handleExportSettings}
              >
                Export
              </Button>
              <Button
                leftIcon={<RepeatIcon />}
                variant="outline"
                size="sm"
                onClick={handleResetDefaults}
                isLoading={saving}
              >
                Reset Defaults
              </Button>
              <Button
                leftIcon={<CheckIcon />}
                colorScheme="blue"
                size="sm"
                onClick={handleSaveSettings}
                isLoading={saving}
                loadingText="Saving..."
              >
                Save Changes
              </Button>
            </HStack>
          </HStack>

          {/* Maintenance Mode Alert */}
          {settings.general.maintenanceMode && (
            <Alert status="warning">
              <AlertIcon />
              <Text>
                <strong>Maintenance Mode Active:</strong> The system is
                currently in maintenance mode. Users cannot access the platform.
              </Text>
            </Alert>
          )}

          {/* Settings Tabs */}
          <Card bg={cardBg}>
            <CardBody>
              <Tabs variant="enclosed">
                <TabList>
                  <Tab>General</Tab>
                  <Tab>Security</Tab>
                  <Tab>Wedding</Tab>
                  <Tab>Moderation</Tab>
                  <Tab>Backup</Tab>
                </TabList>

                <TabPanels>
                  {/* General Settings */}
                  <TabPanel p={6}>
                    <GeneralSettings
                      settings={settings.general}
                      updateSetting={updateSetting}
                    />
                  </TabPanel>

                  {/* Security Settings */}
                  <TabPanel p={6}>
                    <SecuritySettings
                      settings={settings.security}
                      updateSetting={updateSetting}
                    />
                  </TabPanel>

                  {/* Wedding Settings */}
                  <TabPanel p={6}>
                    <WeddingSettings
                      settings={settings.wedding}
                      updateSetting={updateSetting}
                    />
                  </TabPanel>

                  {/* Moderation Settings */}
                  <TabPanel p={6}>
                    <ModerationSettings
                      settings={settings.moderation}
                      updateSetting={updateSetting}
                    />
                  </TabPanel>

                  {/* Backup Settings */}
                  <TabPanel p={6}>
                    <BackupSettings
                      backupSettings={settings.backup}
                      allSettings={settings}
                      updateSetting={updateSetting}
                      formatDate={formatDate}
                    />
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  );
};

export default SystemSettings;
