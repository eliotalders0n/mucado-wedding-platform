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
  FormControl,
  FormLabel,
  Input,
  Select,
  Switch,
  Textarea,
  useToast,
  SimpleGrid,
  Divider,
  useColorModeValue,
  Alert,
  AlertIcon,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
  Spinner,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Progress,
} from "@chakra-ui/react";
import {
  CheckIcon,
  DownloadIcon,
  EmailIcon,
  RepeatIcon,
  ArrowUpIcon,
} from "@chakra-ui/icons";

const SystemSettings = () => {
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    // General Settings
    general: {
      siteName: "Kamba Weddings",
      siteDescription: "Professional Wedding Planning Platform",
      maintenanceMode: false,
      allowRegistrations: true,
      defaultUserRole: "planner",
      maxFileUploadSize: 10, // MB
      supportEmail: "support@kambaweddings.com",
      companyAddress: "Lusaka, Zambia",
    },
    // Security Settings
    security: {
      requireEmailVerification: true,
      passwordMinLength: 8,
      sessionTimeout: 30, // minutes
      maxLoginAttempts: 5,
      enableTwoFactor: false,
      allowedImageTypes: ["jpg", "jpeg", "png", "webp"],
      maxPhotosPerWedding: 500,
    },
    // Email Settings
    email: {
      smtpHost: "",
      smtpPort: 587,
      smtpUsername: "",
      smtpPassword: "",
      fromName: "Kamba Weddings",
      fromEmail: "noreply@kambaweddings.com",
      enableNotifications: true,
    },
    // Wedding Settings
    wedding: {
      defaultPortalEnabled: true,
      defaultPhotoUploads: true,
      defaultPhotoViewing: true,
      defaultGuestCodeRequired: false,
      maxGuestsPerWedding: 1000,
      defaultSeasonalityFactor: 25,
      defaultRegion: "inland",
    },
    // Content Moderation
    moderation: {
      autoApprovePhotos: false,
      requirePhotoReview: true,
      maxPhotoReports: 3,
      enableContentFiltering: true,
      autoFlagKeywords: ["inappropriate", "spam"],
    },
    // Backup & Maintenance
    backup: {
      autoBackupEnabled: true,
      backupFrequency: "daily",
      retentionPeriod: 30, // days
      lastBackup: null,
      backupLocation: "cloud",
    },
  });

  const cardBg = useColorModeValue("white", "gray.800");
  const bgColor = useColorModeValue("gray.50", "gray.900");

  // Load system settings
  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        // In a real app, load from Firebase/API
        // For now, use default settings
        await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate loading

        // Set last backup date for demo
        setSettings((prev) => ({
          ...prev,
          backup: {
            ...prev.backup,
            lastBackup: new Date(Date.now() - 24 * 60 * 60 * 1000), // Yesterday
          },
        }));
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

  // Save settings
  const handleSaveSettings = async () => {
    try {
      setSaving(true);

      // In a real app, save to Firebase/API
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate saving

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
  const handleResetDefaults = () => {
    // Reset to default values
    setSettings({
      ...settings,
      // Reset only general settings for demo
      general: {
        siteName: "Kamba Weddings",
        siteDescription: "Professional Wedding Planning Platform",
        maintenanceMode: false,
        allowRegistrations: true,
        defaultUserRole: "planner",
        maxFileUploadSize: 10,
        supportEmail: "support@kambaweddings.com",
        companyAddress: "Lusaka, Zambia",
      },
    });

    toast({
      title: "Settings Reset",
      description: "Settings have been reset to defaults.",
      status: "info",
      duration: 3000,
      isClosable: true,
    });
  };

  // Export settings
  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kamba-settings-${new Date()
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

          {/* Status Alert */}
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
                  <Tab>Email</Tab>
                  <Tab>Moderation</Tab>
                  <Tab>Backup</Tab>
                </TabList>

                <TabPanels>
                  {/* General Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">Site Name</FormLabel>
                          <Input
                            value={settings.general.siteName}
                            onChange={(e) =>
                              updateSetting(
                                "general",
                                "siteName",
                                e.target.value
                              )
                            }
                            placeholder="Platform name"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">Support Email</FormLabel>
                          <Input
                            type="email"
                            value={settings.general.supportEmail}
                            onChange={(e) =>
                              updateSetting(
                                "general",
                                "supportEmail",
                                e.target.value
                              )
                            }
                            placeholder="support@example.com"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Default User Role
                          </FormLabel>
                          <Select
                            value={settings.general.defaultUserRole}
                            onChange={(e) =>
                              updateSetting(
                                "general",
                                "defaultUserRole",
                                e.target.value
                              )
                            }
                          >
                            <option value="client">Client</option>
                            <option value="planner">Wedding Planner</option>
                            <option value="vendor">Vendor</option>
                          </Select>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Max File Upload Size (MB)
                          </FormLabel>
                          <NumberInput
                            value={settings.general.maxFileUploadSize}
                            onChange={(value) =>
                              updateSetting(
                                "general",
                                "maxFileUploadSize",
                                parseInt(value) || 10
                              )
                            }
                            min={1}
                            max={100}
                          >
                            <NumberInputField />
                            <NumberInputStepper>
                              <NumberIncrementStepper />
                              <NumberDecrementStepper />
                            </NumberInputStepper>
                          </NumberInput>
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <FormLabel fontWeight="600">Site Description</FormLabel>
                        <Textarea
                          value={settings.general.siteDescription}
                          onChange={(e) =>
                            updateSetting(
                              "general",
                              "siteDescription",
                              e.target.value
                            )
                          }
                          placeholder="Brief description of your platform"
                          rows={3}
                        />
                      </FormControl>

                      <FormControl>
                        <FormLabel fontWeight="600">Company Address</FormLabel>
                        <Textarea
                          value={settings.general.companyAddress}
                          onChange={(e) =>
                            updateSetting(
                              "general",
                              "companyAddress",
                              e.target.value
                            )
                          }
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
                              isChecked={settings.general.maintenanceMode}
                              onChange={(e) =>
                                updateSetting(
                                  "general",
                                  "maintenanceMode",
                                  e.target.checked
                                )
                              }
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
                              isChecked={settings.general.allowRegistrations}
                              onChange={(e) =>
                                updateSetting(
                                  "general",
                                  "allowRegistrations",
                                  e.target.checked
                                )
                              }
                              colorScheme="green"
                            />
                          </HStack>
                        </FormControl>
                      </VStack>
                    </VStack>
                  </TabPanel>

                  {/* Security Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">
                            Password Minimum Length
                          </FormLabel>
                          <NumberInput
                            value={settings.security.passwordMinLength}
                            onChange={(value) =>
                              updateSetting(
                                "security",
                                "passwordMinLength",
                                parseInt(value) || 8
                              )
                            }
                            min={6}
                            max={32}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Session Timeout (minutes)
                          </FormLabel>
                          <NumberInput
                            value={settings.security.sessionTimeout}
                            onChange={(value) =>
                              updateSetting(
                                "security",
                                "sessionTimeout",
                                parseInt(value) || 30
                              )
                            }
                            min={5}
                            max={480}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Max Login Attempts
                          </FormLabel>
                          <NumberInput
                            value={settings.security.maxLoginAttempts}
                            onChange={(value) =>
                              updateSetting(
                                "security",
                                "maxLoginAttempts",
                                parseInt(value) || 5
                              )
                            }
                            min={3}
                            max={10}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Max Photos Per Wedding
                          </FormLabel>
                          <NumberInput
                            value={settings.security.maxPhotosPerWedding}
                            onChange={(value) =>
                              updateSetting(
                                "security",
                                "maxPhotosPerWedding",
                                parseInt(value) || 500
                              )
                            }
                            min={50}
                            max={2000}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <FormLabel fontWeight="600">
                          Allowed Image Types
                        </FormLabel>
                        <HStack spacing={4} wrap="wrap">
                          {["jpg", "jpeg", "png", "webp", "gif"].map((type) => (
                            <HStack key={type}>
                              <Switch
                                isChecked={settings.security.allowedImageTypes.includes(
                                  type
                                )}
                                onChange={(e) => {
                                  const currentTypes =
                                    settings.security.allowedImageTypes;
                                  if (e.target.checked) {
                                    updateSetting(
                                      "security",
                                      "allowedImageTypes",
                                      [...currentTypes, type]
                                    );
                                  } else {
                                    updateSetting(
                                      "security",
                                      "allowedImageTypes",
                                      currentTypes.filter((t) => t !== type)
                                    );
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
                                Users must verify their email before accessing
                                the platform
                              </Text>
                            </VStack>
                            <Switch
                              id="email-verification"
                              isChecked={
                                settings.security.requireEmailVerification
                              }
                              onChange={(e) =>
                                updateSetting(
                                  "security",
                                  "requireEmailVerification",
                                  e.target.checked
                                )
                              }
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
                                Enable 2FA for additional security (Admin
                                accounts)
                              </Text>
                            </VStack>
                            <Switch
                              id="two-factor"
                              isChecked={settings.security.enableTwoFactor}
                              onChange={(e) =>
                                updateSetting(
                                  "security",
                                  "enableTwoFactor",
                                  e.target.checked
                                )
                              }
                              colorScheme="green"
                            />
                          </HStack>
                        </FormControl>
                      </VStack>
                    </VStack>
                  </TabPanel>

                  {/* Wedding Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <Text fontSize="md" fontWeight="600">
                        Default Wedding Portal Settings
                      </Text>

                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">Default Region</FormLabel>
                          <Select
                            value={settings.wedding.defaultRegion}
                            onChange={(e) =>
                              updateSetting(
                                "wedding",
                                "defaultRegion",
                                e.target.value
                              )
                            }
                          >
                            <option value="inland">Inland (Lusaka)</option>
                            <option value="coastal">Coastal (Siavonga)</option>
                            <option value="premium">
                              Premium (Livingstone)
                            </option>
                          </Select>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Max Guests Per Wedding
                          </FormLabel>
                          <NumberInput
                            value={settings.wedding.maxGuestsPerWedding}
                            onChange={(value) =>
                              updateSetting(
                                "wedding",
                                "maxGuestsPerWedding",
                                parseInt(value) || 1000
                              )
                            }
                            min={50}
                            max={5000}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <FormLabel fontWeight="600">
                          Default Seasonality Factor (%)
                        </FormLabel>
                        <Slider
                          value={settings.wedding.defaultSeasonalityFactor}
                          onChange={(value) =>
                            updateSetting(
                              "wedding",
                              "defaultSeasonalityFactor",
                              value
                            )
                          }
                          min={0}
                          max={50}
                          step={5}
                          colorScheme="blue"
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
                            value={settings.wedding.defaultSeasonalityFactor}
                            textAlign="center"
                            bg="blue.500"
                            color="white"
                            mt="-10"
                            ml="-5"
                            w="10"
                            fontSize="sm"
                            borderRadius="md"
                          >
                            {settings.wedding.defaultSeasonalityFactor}%
                          </SliderMark>
                          <SliderTrack>
                            <SliderFilledTrack />
                          </SliderTrack>
                          <SliderThumb />
                        </Slider>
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
                              isChecked={settings.wedding.defaultPortalEnabled}
                              onChange={(e) =>
                                updateSetting(
                                  "wedding",
                                  "defaultPortalEnabled",
                                  e.target.checked
                                )
                              }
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
                              isChecked={settings.wedding.defaultPhotoUploads}
                              onChange={(e) =>
                                updateSetting(
                                  "wedding",
                                  "defaultPhotoUploads",
                                  e.target.checked
                                )
                              }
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
                              isChecked={settings.wedding.defaultPhotoViewing}
                              onChange={(e) =>
                                updateSetting(
                                  "wedding",
                                  "defaultPhotoViewing",
                                  e.target.checked
                                )
                              }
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
                              isChecked={
                                settings.wedding.defaultGuestCodeRequired
                              }
                              onChange={(e) =>
                                updateSetting(
                                  "wedding",
                                  "defaultGuestCodeRequired",
                                  e.target.checked
                                )
                              }
                              colorScheme="orange"
                            />
                          </HStack>
                        </FormControl>
                      </VStack>
                    </VStack>
                  </TabPanel>

                  {/* Email Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <Alert status="info">
                        <AlertIcon />
                        <Text fontSize="sm">
                          Configure SMTP settings for system emails
                          (notifications, password resets, etc.)
                        </Text>
                      </Alert>

                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">From Name</FormLabel>
                          <Input
                            value={settings.email.fromName}
                            onChange={(e) =>
                              updateSetting("email", "fromName", e.target.value)
                            }
                            placeholder="Kamba Weddings"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">From Email</FormLabel>
                          <Input
                            type="email"
                            value={settings.email.fromEmail}
                            onChange={(e) =>
                              updateSetting(
                                "email",
                                "fromEmail",
                                e.target.value
                              )
                            }
                            placeholder="noreply@kambaweddings.com"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">SMTP Host</FormLabel>
                          <Input
                            value={settings.email.smtpHost}
                            onChange={(e) =>
                              updateSetting("email", "smtpHost", e.target.value)
                            }
                            placeholder="smtp.gmail.com"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">SMTP Port</FormLabel>
                          <NumberInput
                            value={settings.email.smtpPort}
                            onChange={(value) =>
                              updateSetting(
                                "email",
                                "smtpPort",
                                parseInt(value) || 587
                              )
                            }
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">SMTP Username</FormLabel>
                          <Input
                            value={settings.email.smtpUsername}
                            onChange={(e) =>
                              updateSetting(
                                "email",
                                "smtpUsername",
                                e.target.value
                              )
                            }
                            placeholder="your-email@gmail.com"
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">SMTP Password</FormLabel>
                          <Input
                            type="password"
                            value={settings.email.smtpPassword}
                            onChange={(e) =>
                              updateSetting(
                                "email",
                                "smtpPassword",
                                e.target.value
                              )
                            }
                            placeholder="••••••••"
                          />
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <HStack justify="space-between">
                          <VStack align="start" spacing={1}>
                            <FormLabel htmlFor="email-notifications" mb={0}>
                              Enable Email Notifications
                            </FormLabel>
                            <Text fontSize="sm" color="gray.600">
                              Send system emails for user actions and alerts
                            </Text>
                          </VStack>
                          <Switch
                            id="email-notifications"
                            isChecked={settings.email.enableNotifications}
                            onChange={(e) =>
                              updateSetting(
                                "email",
                                "enableNotifications",
                                e.target.checked
                              )
                            }
                            colorScheme="blue"
                          />
                        </HStack>
                      </FormControl>

                      <HStack>
                        <Button
                          leftIcon={<EmailIcon />}
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "Test Email Sent",
                              description:
                                "Check your inbox for the test email.",
                              status: "info",
                              duration: 3000,
                            });
                          }}
                        >
                          Send Test Email
                        </Button>
                      </HStack>
                    </VStack>
                  </TabPanel>

                  {/* Moderation Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">
                            Max Photo Reports
                          </FormLabel>
                          <NumberInput
                            value={settings.moderation.maxPhotoReports}
                            onChange={(value) =>
                              updateSetting(
                                "moderation",
                                "maxPhotoReports",
                                parseInt(value) || 3
                              )
                            }
                            min={1}
                            max={10}
                          >
                            <NumberInputField />
                          </NumberInput>
                          <Text fontSize="xs" color="gray.600">
                            Auto-flag photos after this many reports
                          </Text>
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <FormLabel fontWeight="600">
                          Auto-Flag Keywords
                        </FormLabel>
                        <Textarea
                          value={settings.moderation.autoFlagKeywords.join(
                            ", "
                          )}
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
                        <Text fontSize="xs" color="gray.600">
                          Comma-separated keywords that trigger automatic
                          flagging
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
                                Automatically approve uploaded photos without
                                review
                              </Text>
                            </VStack>
                            <Switch
                              id="auto-approve"
                              isChecked={settings.moderation.autoApprovePhotos}
                              onChange={(e) =>
                                updateSetting(
                                  "moderation",
                                  "autoApprovePhotos",
                                  e.target.checked
                                )
                              }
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
                                All photos must be manually reviewed before
                                display
                              </Text>
                            </VStack>
                            <Switch
                              id="require-review"
                              isChecked={settings.moderation.requirePhotoReview}
                              onChange={(e) =>
                                updateSetting(
                                  "moderation",
                                  "requirePhotoReview",
                                  e.target.checked
                                )
                              }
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
                                Use AI to detect inappropriate content
                                automatically
                              </Text>
                            </VStack>
                            <Switch
                              id="content-filtering"
                              isChecked={
                                settings.moderation.enableContentFiltering
                              }
                              onChange={(e) =>
                                updateSetting(
                                  "moderation",
                                  "enableContentFiltering",
                                  e.target.checked
                                )
                              }
                              colorScheme="purple"
                            />
                          </HStack>
                        </FormControl>
                      </VStack>
                    </VStack>
                  </TabPanel>

                  {/* Backup Settings */}
                  <TabPanel p={6}>
                    <VStack spacing={6} align="stretch">
                      <Alert status="info">
                        <AlertIcon />
                        <Text fontSize="sm">
                          Regular backups ensure your data is safe. Configure
                          automatic backup settings below.
                        </Text>
                      </Alert>

                      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6}>
                        <FormControl>
                          <FormLabel fontWeight="600">
                            Backup Frequency
                          </FormLabel>
                          <Select
                            value={settings.backup.backupFrequency}
                            onChange={(e) =>
                              updateSetting(
                                "backup",
                                "backupFrequency",
                                e.target.value
                              )
                            }
                          >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                          </Select>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Retention Period (days)
                          </FormLabel>
                          <NumberInput
                            value={settings.backup.retentionPeriod}
                            onChange={(value) =>
                              updateSetting(
                                "backup",
                                "retentionPeriod",
                                parseInt(value) || 30
                              )
                            }
                            min={7}
                            max={365}
                          >
                            <NumberInputField />
                          </NumberInput>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">
                            Backup Location
                          </FormLabel>
                          <Select
                            value={settings.backup.backupLocation}
                            onChange={(e) =>
                              updateSetting(
                                "backup",
                                "backupLocation",
                                e.target.value
                              )
                            }
                          >
                            <option value="cloud">Cloud Storage</option>
                            <option value="local">Local Storage</option>
                            <option value="both">Both</option>
                          </Select>
                        </FormControl>

                        <FormControl>
                          <FormLabel fontWeight="600">Last Backup</FormLabel>
                          <Input
                            value={formatDate(settings.backup.lastBackup)}
                            isReadOnly
                            bg="gray.50"
                          />
                        </FormControl>
                      </SimpleGrid>

                      <FormControl>
                        <HStack justify="space-between">
                          <VStack align="start" spacing={1}>
                            <FormLabel htmlFor="auto-backup" mb={0}>
                              Enable Automatic Backups
                            </FormLabel>
                            <Text fontSize="sm" color="gray.600">
                              Automatically backup system data based on
                              frequency setting
                            </Text>
                          </VStack>
                          <Switch
                            id="auto-backup"
                            isChecked={settings.backup.autoBackupEnabled}
                            onChange={(e) =>
                              updateSetting(
                                "backup",
                                "autoBackupEnabled",
                                e.target.checked
                              )
                            }
                            colorScheme="blue"
                          />
                        </HStack>
                      </FormControl>

                      <Divider />

                      <VStack spacing={4} align="start">
                        <Text fontSize="md" fontWeight="600">
                          Backup Actions
                        </Text>

                        <HStack spacing={4}>
                          <Button
                            leftIcon={<DownloadIcon />}
                            colorScheme="blue"
                            size="sm"
                            onClick={() => {
                              toast({
                                title: "Backup Started",
                                description: "Manual backup is in progress...",
                                status: "info",
                                duration: 3000,
                              });
                            }}
                          >
                            Create Backup Now
                          </Button>

                          <Button
                            leftIcon={<ArrowUpIcon />}
                            variant="outline"
                            size="sm"
                            onClick={onOpen}
                          >
                            Restore from Backup
                          </Button>
                        </HStack>

                        <Progress
                          value={85}
                          colorScheme="blue"
                          size="lg"
                          w="full"
                          borderRadius="md"
                        />
                        <Text fontSize="sm" color="gray.600">
                          Storage used: 85% of backup quota
                        </Text>
                      </VStack>
                    </VStack>
                  </TabPanel>
                </TabPanels>
              </Tabs>
            </CardBody>
          </Card>
        </VStack>

        {/* Restore Backup Modal */}
        <Modal isOpen={isOpen} onClose={onClose}>
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>Restore from Backup</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4} align="stretch">
                <Alert status="warning">
                  <AlertIcon />
                  <Text fontSize="sm">
                    Restoring from backup will overwrite current data. This
                    action cannot be undone.
                  </Text>
                </Alert>

                <FormControl>
                  <FormLabel>Select Backup File</FormLabel>
                  <Input type="file" accept=".json,.zip" />
                </FormControl>

                <Text fontSize="sm" color="gray.600">
                  Choose a backup file to restore system settings and data.
                </Text>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>
                Cancel
              </Button>
              <Button
                colorScheme="orange"
                onClick={() => {
                  toast({
                    title: "Restore Complete",
                    description: "System has been restored from backup.",
                    status: "success",
                    duration: 3000,
                  });
                  onClose();
                }}
              >
                Restore
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Container>
    </Box>
  );
};

export default SystemSettings;
