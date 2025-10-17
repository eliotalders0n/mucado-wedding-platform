import {
  Box,
  Container,
  Heading,
  VStack,
  Card,
  CardBody,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Switch,
  HStack,
  Alert,
  AlertIcon,
  useToast,
  Code,
  Badge,
  Divider,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Flex,
} from "@chakra-ui/react";
import { useState, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import { getPhotos, getGuests } from "../../firebase/firestore";
import { ExternalLinkIcon, CopyIcon, DownloadIcon } from "@chakra-ui/icons";
import QRCode from "react-qr-code";
import * as QRCodeLib from "qrcode";

export default function PortalSettings() {
  const { currentWedding, updateCurrentWedding } = useWedding();
  const [portalData, setPortalData] = useState({
    photos: [],
    guests: [],
    loading: true,
  });
  const [settings, setSettings] = useState({
    portalEnabled: false,
    guestCodeRequired: true,
    allowPhotoUploads: true,
    allowPhotoViewing: true,
    allowTimelineViewing: true,
    guestAccessCode: "",
    portalMessage: "",
    loading: false,
    hasUnsavedChanges: false,
  });
  const toast = useToast();

  useEffect(() => {
    if (currentWedding) {
      setSettings((prev) => ({
        ...prev,
        portalEnabled: currentWedding.portalEnabled || false,
        guestCodeRequired: currentWedding.guestCodeRequired !== false,
        allowPhotoUploads: currentWedding.allowPhotoUploads !== false,
        allowPhotoViewing: currentWedding.allowPhotoViewing !== false,
        allowTimelineViewing: currentWedding.allowTimelineViewing !== false,
        guestAccessCode: currentWedding.guestAccessCode || "",
        portalMessage: currentWedding.portalMessage || "",
      }));

      loadPortalData();
    }
  }, [currentWedding]);

  const loadPortalData = async () => {
    if (!currentWedding) return;

    try {
      const [photos, guests] = await Promise.all([
        getPhotos(currentWedding.id),
        getGuests(currentWedding.id),
      ]);

      setPortalData({
        photos,
        guests,
        loading: false,
      });
    } catch (error) {
      console.error("Error loading portal data:", error);
      setPortalData((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleSettingChange = (field, value) => {
    setSettings((prev) => ({ ...prev, [field]: value, hasUnsavedChanges: true }));
  };

  const generateAccessCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    console.log('Generated access code:', code);
    handleSettingChange("guestAccessCode", code);
    toast({
      title: "Access code generated!",
      description: `New code: ${code}. Remember to save your settings!`,
      status: "warning",
      duration: 5000,
    });
  };

  const {
    isOpen: isQROpen,
    onOpen: onQROpen,
    onClose: onQRClose,
  } = useDisclosure();

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied!`,
      status: "success",
      duration: 2000,
    });
  };

  const downloadQRCode = async () => {
    try {
      const qrCodeDataURL = await QRCodeLib.toDataURL(portalUrl, {
        width: 512,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });

      const link = document.createElement("a");
      link.href = qrCodeDataURL;
      link.download = `${currentWedding.couple || "wedding"}-portal-qr.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "QR Code downloaded!",
        status: "success",
        duration: 2000,
      });
    } catch (error) {
      console.error("Error generating QR code:", error);
      toast({
        title: "Error downloading QR code",
        status: "error",
        duration: 3000,
      });
    }
  };

  const sharePortal = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${currentWedding.couple || "Our Wedding"} Portal`,
          text: "Join us in celebrating our special day! View and share photos from our wedding.",
          url: portalUrl,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          copyToClipboard(portalUrl, "Portal URL");
        }
      }
    } else {
      copyToClipboard(portalUrl, "Portal URL");
    }
  };

  const saveSettings = async () => {
    if (!currentWedding) return;

    try {
      setSettings((prev) => ({ ...prev, loading: true }));

      const settingsToSave = {
        portalEnabled: settings.portalEnabled,
        guestCodeRequired: settings.guestCodeRequired,
        allowPhotoUploads: settings.allowPhotoUploads,
        allowPhotoViewing: settings.allowPhotoViewing,
        allowTimelineViewing: settings.allowTimelineViewing,
        guestAccessCode: settings.guestAccessCode,
        portalMessage: settings.portalMessage,
      };

      console.log('Saving portal settings:', settingsToSave);

      await updateCurrentWedding(settingsToSave);

      toast({
        title: "Portal settings saved!",
        description: `Access code: ${settings.guestAccessCode}`,
        status: "success",
        duration: 3000,
      });

      // Reset unsaved changes flag
      setSettings((prev) => ({ ...prev, hasUnsavedChanges: false }));
    } catch (error) {
      console.error("Error saving settings:", error);
      toast({
        title: "Error saving settings",
        description: "Please try again",
        status: "error",
        duration: 3000,
      });
    } finally {
      setSettings((prev) => ({ ...prev, loading: false }));
    }
  };

  if (!currentWedding) {
    return (
      <Container maxW="7xl" py={8}>
        <Alert status="warning">
          <AlertIcon />
          Please select a wedding to manage portal settings.
        </Alert>
      </Container>
    );
  }

  const portalUrl = `${window.location.origin}/portal/${currentWedding.id}`;
  const totalPhotos = portalData.photos.length;
  const guestsWithAccess = portalData.guests.filter((g) => g.accessCode).length;

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>
            Guest Portal Settings
          </Heading>
          <Text color="gray.600">
            Manage how guests interact with your wedding portal
          </Text>
        </Box>

        {/* Portal Stats */}
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={6}>
          <Stat>
            <StatLabel>Portal Status</StatLabel>
            <StatNumber>
              <Badge
                colorScheme={settings.portalEnabled ? "green" : "red"}
                variant="solid"
              >
                {settings.portalEnabled ? "Active" : "Disabled"}
              </Badge>
            </StatNumber>
            <StatHelpText>
              {settings.portalEnabled ? "Guests can access" : "Access blocked"}
            </StatHelpText>
          </Stat>

          <Stat>
            <StatLabel>Photos Shared</StatLabel>
            <StatNumber color="brand.500">{totalPhotos}</StatNumber>
            <StatHelpText>By guests</StatHelpText>
          </Stat>

          <Stat>
            <StatLabel>Guest Access</StatLabel>
            <StatNumber color="gold.500">{guestsWithAccess}</StatNumber>
            <StatHelpText>Have access codes</StatHelpText>
          </Stat>

          <Stat>
            <StatLabel>Total Guests</StatLabel>
            <StatNumber color="elegant.500">
              {portalData.guests.length}
            </StatNumber>
            <StatHelpText>On guest list</StatHelpText>
          </Stat>
        </SimpleGrid>

        {/* Portal URL */}
        <Card>
          <CardBody>
            <Heading size="md" mb={4}>
              Portal Access
            </Heading>
            <VStack align="stretch" spacing={4}>
              <Box>
                <Text fontWeight="semibold" mb={2}>
                  Portal URL
                </Text>
                <HStack>
                  <Code
                    flex={1}
                    p={3}
                    fontSize="sm"
                    bg="gray.100"
                    borderRadius={"12px"}
                  >
                    {portalUrl}
                  </Code>
                  <IconButton
                    bg={"gray.700"}
                    icon={<CopyIcon />}
                    onClick={() => copyToClipboard(portalUrl, "Portal URL")}
                    size="md"
                    title="Copy URL"
                  />
                  <Button
                    leftIcon={<ExternalLinkIcon />}
                    bg={"gray.700"}
                    size="md"
                    onClick={() => window.open(portalUrl, "_blank")}
                  >
                    Preview
                  </Button>
                </HStack>

                <Flex gap={3} mt={4}>
                  <Button
                    colorScheme="brand"
                    variant="outline"
                    onClick={onQROpen}
                    size="sm"
                  >
                    Show QR Code
                  </Button>
                  <Button
                    colorScheme="gold"
                    variant="outline"
                    onClick={sharePortal}
                    size="sm"
                  >
                    Share Portal
                  </Button>
                </Flex>
              </Box>

              {settings.guestCodeRequired && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>
                    Guest Access Code
                  </Text>
                  <HStack>
                    <Input
                      value={settings.guestAccessCode}
                      onChange={(e) =>
                        handleSettingChange("guestAccessCode", e.target.value)
                      }
                      placeholder="Enter access code"
                      bg="white"
                    />
                    <Button
                      onClick={generateAccessCode}
                      size="md"
                      bg={"gray.700"}
                    >
                      Generate
                    </Button>
                    <IconButton
                      icon={<CopyIcon />}
                      bg={"gray.700"}
                      onClick={() =>
                        copyToClipboard(settings.guestAccessCode, "Access code")
                      }
                      isDisabled={!settings.guestAccessCode}
                    />
                  </HStack>
                  <Text fontSize="sm" color="gray.500" mt={1}>
                    Guests will need this code to access the portal
                  </Text>
                </Box>
              )}
            </VStack>
          </CardBody>
        </Card>

        {/* Portal Settings */}
        <Card>
          <CardBody>
            <Heading size="md" mb={6}>
              Portal Configuration
            </Heading>
            <VStack align="stretch" spacing={6}>
              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="semibold">Enable Guest Portal</Text>
                  <Text fontSize="sm" color="gray.600">
                    Allow guests to access the wedding portal
                  </Text>
                </Box>
                <Switch
                  isChecked={settings.portalEnabled}
                  onChange={(e) =>
                    handleSettingChange("portalEnabled", e.target.checked)
                  }
                  colorScheme="brand"
                  size="lg"
                />
              </HStack>

              <Divider />

              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="semibold">Require Access Code</Text>
                  <Text fontSize="sm" color="gray.600">
                    Guests need a code to access the portal
                  </Text>
                </Box>
                <Switch
                  isChecked={settings.guestCodeRequired}
                  onChange={(e) =>
                    handleSettingChange("guestCodeRequired", e.target.checked)
                  }
                  colorScheme="brand"
                  size="lg"
                />
              </HStack>

              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="semibold">Allow Photo Uploads</Text>
                  <Text fontSize="sm" color="gray.600">
                    Guests can upload their photos
                  </Text>
                </Box>
                <Switch
                  isChecked={settings.allowPhotoUploads}
                  onChange={(e) =>
                    handleSettingChange("allowPhotoUploads", e.target.checked)
                  }
                  colorScheme="brand"
                  size="lg"
                />
              </HStack>

              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="semibold">Allow Photo Viewing</Text>
                  <Text fontSize="sm" color="gray.600">
                    Guests can view the photo gallery
                  </Text>
                </Box>
                <Switch
                  isChecked={settings.allowPhotoViewing}
                  onChange={(e) =>
                    handleSettingChange("allowPhotoViewing", e.target.checked)
                  }
                  colorScheme="brand"
                  size="lg"
                />
              </HStack>

              <HStack justify="space-between">
                <Box>
                  <Text fontWeight="semibold">Allow Timeline Viewing</Text>
                  <Text fontSize="sm" color="gray.600">
                    Guests can view the wedding timeline
                  </Text>
                </Box>
                <Switch
                  isChecked={settings.allowTimelineViewing}
                  onChange={(e) =>
                    handleSettingChange("allowTimelineViewing", e.target.checked)
                  }
                  colorScheme="brand"
                  size="lg"
                />
              </HStack>
            </VStack>
          </CardBody>
        </Card>

        {/* Welcome Message */}
        <Card>
          <CardBody>
            <Heading size="md" mb={4}>
              Portal Welcome Message
            </Heading>
            <FormControl>
              <FormLabel>Custom message for guests</FormLabel>
              <Textarea
                value={settings.portalMessage}
                onChange={(e) =>
                  handleSettingChange("portalMessage", e.target.value)
                }
                placeholder="Welcome to our special day! Feel free to share your photos and memories..."
                rows={4}
                bg="white"
              />
              <Text fontSize="sm" color="gray.500" mt={2}>
                This message will appear on the guest experience page
              </Text>
            </FormControl>
          </CardBody>
        </Card>

        {/* Save Button */}
        <Card>
          <CardBody>
            <HStack justify="space-between">
              <Box>
                <Text fontWeight="semibold">Save Changes</Text>
                <Text fontSize="sm" color="gray.600">
                  Apply these settings to your guest portal
                </Text>
              </Box>
              <Button
                colorScheme={settings.hasUnsavedChanges ? "orange" : "brand"}
                size="lg"
                onClick={saveSettings}
                isLoading={settings.loading}
                loadingText="Saving..."
                variant={settings.hasUnsavedChanges ? "solid" : "outline"}
              >
                {settings.hasUnsavedChanges ? "Save Changes" : "Save Portal Settings"}
              </Button>
            </HStack>
          </CardBody>
        </Card>

        {/* Portal Preview */}
        {settings.portalEnabled && (
          <Alert status="info" borderRadius="md">
            <AlertIcon />
            <Box>
              <Text fontWeight="semibold">Portal is Live!</Text>
              <Text fontSize="sm">
                Your guests can now access the portal at:{" "}
                <Code fontSize="xs">{portalUrl}</Code>
              </Text>
            </Box>
          </Alert>
        )}
      </VStack>

      {/* QR Code Modal */}
      <Modal isOpen={isQROpen} onClose={onQRClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader textAlign="center">
            Portal QR Code
            <Text fontSize="sm" color="gray.600" fontWeight="normal" mt={1}>
              {currentWedding.couple || "Wedding"} Guest Portal
            </Text>
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody pb={6}>
            <VStack spacing={6}>
              <Box p={4} bg="white" borderRadius="lg" shadow="md">
                <QRCode
                  value={portalUrl}
                  size={256}
                  style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                  viewBox={`0 0 256 256`}
                />
              </Box>

              <Text fontSize="sm" color="gray.600" textAlign="center">
                Guests can scan this QR code to access the wedding portal
              </Text>

              <HStack spacing={3}>
                <Button
                  leftIcon={<DownloadIcon />}
                  onClick={downloadQRCode}
                  colorScheme="brand"
                  variant="outline"
                >
                  Download
                </Button>
                <Button
                  leftIcon={<CopyIcon />}
                  onClick={() => copyToClipboard(portalUrl, "Portal URL")}
                  colorScheme="gold"
                  variant="outline"
                >
                  Copy URL
                </Button>
                <Button
                  onClick={sharePortal}
                  colorScheme="elegant"
                  variant="outline"
                >
                  Share
                </Button>
              </HStack>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </Container>
  );
}
