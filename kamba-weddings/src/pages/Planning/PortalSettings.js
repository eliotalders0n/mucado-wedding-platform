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
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { useWedding } from '../../contexts/WeddingContext';
import { getPhotos, getGuests, generateRandomString } from '../../firebase/firestore';
import { ExternalLinkIcon, CopyIcon } from '@chakra-ui/icons';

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
    guestAccessCode: '',
    portalMessage: '',
    loading: false,
  });
  const toast = useToast();

  useEffect(() => {
    if (currentWedding) {
      setSettings(prev => ({
        ...prev,
        portalEnabled: currentWedding.portalEnabled || false,
        guestCodeRequired: currentWedding.guestCodeRequired !== false,
        allowPhotoUploads: currentWedding.allowPhotoUploads !== false,
        allowPhotoViewing: currentWedding.allowPhotoViewing !== false,
        guestAccessCode: currentWedding.guestAccessCode || '',
        portalMessage: currentWedding.portalMessage || '',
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
      console.error('Error loading portal data:', error);
      setPortalData(prev => ({ ...prev, loading: false }));
    }
  };

  const handleSettingChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const generateAccessCode = () => {
    const code = Math.random().toString(36).substring(2, 8).toUpperCase();
    handleSettingChange('guestAccessCode', code);
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${label} copied!`,
      status: 'success',
      duration: 2000,
    });
  };

  const saveSettings = async () => {
    if (!currentWedding) return;

    try {
      setSettings(prev => ({ ...prev, loading: true }));

      await updateCurrentWedding({
        portalEnabled: settings.portalEnabled,
        guestCodeRequired: settings.guestCodeRequired,
        allowPhotoUploads: settings.allowPhotoUploads,
        allowPhotoViewing: settings.allowPhotoViewing,
        guestAccessCode: settings.guestAccessCode,
        portalMessage: settings.portalMessage,
      });

      toast({
        title: 'Portal settings saved!',
        status: 'success',
        duration: 3000,
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      toast({
        title: 'Error saving settings',
        description: 'Please try again',
        status: 'error',
        duration: 3000,
      });
    } finally {
      setSettings(prev => ({ ...prev, loading: false }));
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
  const guestsWithAccess = portalData.guests.filter(g => g.accessCode).length;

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
              <Badge colorScheme={settings.portalEnabled ? 'green' : 'red'} variant="solid">
                {settings.portalEnabled ? 'Active' : 'Disabled'}
              </Badge>
            </StatNumber>
            <StatHelpText>{settings.portalEnabled ? 'Guests can access' : 'Access blocked'}</StatHelpText>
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
            <StatNumber color="elegant.500">{portalData.guests.length}</StatNumber>
            <StatHelpText>On guest list</StatHelpText>
          </Stat>
        </SimpleGrid>

        {/* Portal URL */}
        <Card>
          <CardBody>
            <Heading size="md" mb={4}>Portal Access</Heading>
            <VStack align="stretch" spacing={4}>
              <Box>
                <Text fontWeight="semibold" mb={2}>Portal URL</Text>
                <HStack>
                  <Code flex={1} p={3} fontSize="sm" bg="gray.50">
                    {portalUrl}
                  </Code>
                  <IconButton
                    icon={<CopyIcon />}
                    onClick={() => copyToClipboard(portalUrl, 'Portal URL')}
                    size="sm"
                  />
                  <Button
                    leftIcon={<ExternalLinkIcon />}
                    size="sm"
                    onClick={() => window.open(portalUrl, '_blank')}
                  >
                    Preview
                  </Button>
                </HStack>
              </Box>

              {settings.guestCodeRequired && (
                <Box>
                  <Text fontWeight="semibold" mb={2}>Guest Access Code</Text>
                  <HStack>
                    <Input
                      value={settings.guestAccessCode}
                      onChange={(e) => handleSettingChange('guestAccessCode', e.target.value)}
                      placeholder="Enter access code"
                      bg="white"
                    />
                    <Button onClick={generateAccessCode} size="md">
                      Generate
                    </Button>
                    <IconButton
                      icon={<CopyIcon />}
                      onClick={() => copyToClipboard(settings.guestAccessCode, 'Access code')}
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
            <Heading size="md" mb={6}>Portal Configuration</Heading>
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
                  onChange={(e) => handleSettingChange('portalEnabled', e.target.checked)}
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
                  onChange={(e) => handleSettingChange('guestCodeRequired', e.target.checked)}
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
                  onChange={(e) => handleSettingChange('allowPhotoUploads', e.target.checked)}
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
                  onChange={(e) => handleSettingChange('allowPhotoViewing', e.target.checked)}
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
            <Heading size="md" mb={4}>Portal Welcome Message</Heading>
            <FormControl>
              <FormLabel>Custom message for guests</FormLabel>
              <Textarea
                value={settings.portalMessage}
                onChange={(e) => handleSettingChange('portalMessage', e.target.value)}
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
                colorScheme="brand"
                size="lg"
                onClick={saveSettings}
                isLoading={settings.loading}
                loadingText="Saving..."
              >
                Save Portal Settings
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
                Your guests can now access the portal at: <Code fontSize="xs">{portalUrl}</Code>
              </Text>
            </Box>
          </Alert>
        )}
      </VStack>
    </Container>
  );
}