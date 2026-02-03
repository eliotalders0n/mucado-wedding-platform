import { useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  SimpleGrid,
  Box,
  Tag,
  TagLabel,
  TagCloseButton,
  Wrap,
  WrapItem,
  IconButton,
  Divider,
  useToast
} from '@chakra-ui/react';
import { AddIcon, DeleteIcon } from '@chakra-ui/icons';

const SPECIALTY_OPTIONS = [
  'Luxury Weddings',
  'Outdoor Weddings',
  'Destination Weddings',
  'Traditional Ceremonies',
  'Beach Weddings',
  'Garden Weddings',
  'Church Weddings',
  'Small/Intimate Weddings',
  'Large Scale Events',
  'Budget-Friendly Weddings',
  'Eco-Friendly Weddings',
  'Multi-Day Events'
];

const REGION_OPTIONS = [
  'Lusaka',
  'Copperbelt',
  'Southern Province',
  'Livingstone',
  'Central Province',
  'Eastern Province',
  'Northern Province',
  'Western Province',
  'Nationwide'
];

const ServicesStep = ({ onNext, onSkip, onSave, canSkip }) => {
  const [packages, setPackages] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [regions, setRegions] = useState([]);
  const [budgetRange, setBudgetRange] = useState({ min: '', max: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toast = useToast();

  const [newPackage, setNewPackage] = useState({
    name: '',
    description: '',
    price: '',
    priceType: 'fixed',
    features: ''
  });

  const handleAddPackage = () => {
    if (!newPackage.name || !newPackage.price) {
      toast({
        title: 'Please fill in package name and price',
        status: 'warning',
        duration: 2000
      });
      return;
    }

    const pkg = {
      id: `pkg_${Date.now()}`,
      name: newPackage.name,
      description: newPackage.description,
      price: parseFloat(newPackage.price),
      currency: 'ZMW',
      priceType: newPackage.priceType,
      features: newPackage.features.split(',').map(f => f.trim()).filter(Boolean),
      isPopular: packages.length === 0
    };

    setPackages(prev => [...prev, pkg]);
    setNewPackage({
      name: '',
      description: '',
      price: '',
      priceType: 'fixed',
      features: ''
    });
  };

  const handleRemovePackage = (id) => {
    setPackages(prev => prev.filter(p => p.id !== id));
  };

  const toggleSpecialty = (specialty) => {
    setSpecialties(prev =>
      prev.includes(specialty)
        ? prev.filter(s => s !== specialty)
        : [...prev, specialty]
    );
  };

  const toggleRegion = (region) => {
    setRegions(prev =>
      prev.includes(region)
        ? prev.filter(r => r !== region)
        : [...prev, region]
    );
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave({
        services: {
          packages,
          specialties,
          regions,
          averageBudgetRange: {
            min: parseFloat(budgetRange.min) || 0,
            max: parseFloat(budgetRange.max) || 0
          }
        }
      });
      onNext();
    } catch (error) {
      console.error('Error saving services:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <VStack spacing={6} py={6} px={4} maxH="70vh" overflowY="auto">
      <VStack spacing={2} textAlign="center">
        <Heading size="lg" color="black">
          Your Services
        </Heading>
        <Text color="gray.600">
          Define your packages and specialties
        </Text>
      </VStack>

      <VStack spacing={6} w="full" maxW="lg" align="stretch">
        {/* Service Packages */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Service Packages
          </Text>

          {packages.length > 0 && (
            <VStack spacing={3} mb={4}>
              {packages.map((pkg) => (
                <Box
                  key={pkg.id}
                  w="full"
                  p={4}
                  borderWidth="1px"
                  borderRadius="lg"
                  borderColor="gray.200"
                >
                  <HStack justify="space-between">
                    <VStack align="start" spacing={1}>
                      <Text fontWeight="semibold">{pkg.name}</Text>
                      <Text fontSize="sm" color="gray.600">
                        {pkg.priceType === 'starting_from' ? 'From ' : ''}
                        K{pkg.price.toLocaleString()}
                      </Text>
                    </VStack>
                    <IconButton
                      icon={<DeleteIcon />}
                      size="sm"
                      variant="ghost"
                      colorScheme="red"
                      onClick={() => handleRemovePackage(pkg.id)}
                      aria-label="Remove package"
                    />
                  </HStack>
                </Box>
              ))}
            </VStack>
          )}

          <Box p={4} bg="gray.50" borderRadius="lg">
            <SimpleGrid columns={{ base: 1, md: 2 }} spacing={3}>
              <FormControl>
                <FormLabel fontSize="sm">Package Name</FormLabel>
                <Input
                  size="sm"
                  value={newPackage.name}
                  onChange={(e) => setNewPackage(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g., Full Planning Package"
                  bg="white"
                />
              </FormControl>

              <HStack>
                <FormControl>
                  <FormLabel fontSize="sm">Price (ZMW)</FormLabel>
                  <Input
                    size="sm"
                    type="number"
                    value={newPackage.price}
                    onChange={(e) => setNewPackage(p => ({ ...p, price: e.target.value }))}
                    placeholder="15000"
                    bg="white"
                  />
                </FormControl>

                <FormControl>
                  <FormLabel fontSize="sm">Type</FormLabel>
                  <Select
                    size="sm"
                    value={newPackage.priceType}
                    onChange={(e) => setNewPackage(p => ({ ...p, priceType: e.target.value }))}
                    bg="white"
                  >
                    <option value="fixed">Fixed</option>
                    <option value="starting_from">Starting From</option>
                    <option value="custom">Custom Quote</option>
                  </Select>
                </FormControl>
              </HStack>
            </SimpleGrid>

            <FormControl mt={3}>
              <FormLabel fontSize="sm">Description</FormLabel>
              <Textarea
                size="sm"
                value={newPackage.description}
                onChange={(e) => setNewPackage(p => ({ ...p, description: e.target.value }))}
                placeholder="What's included in this package..."
                rows={2}
                bg="white"
              />
            </FormControl>

            <FormControl mt={3}>
              <FormLabel fontSize="sm">Features (comma-separated)</FormLabel>
              <Input
                size="sm"
                value={newPackage.features}
                onChange={(e) => setNewPackage(p => ({ ...p, features: e.target.value }))}
                placeholder="Venue selection, Vendor coordination, Timeline management"
                bg="white"
              />
            </FormControl>

            <Button
              size="sm"
              leftIcon={<AddIcon />}
              mt={3}
              onClick={handleAddPackage}
              bg="gold.500"
              color="white"
              _hover={{ bg: 'gold.500Hover' }}
            >
              Add Package
            </Button>
          </Box>
        </Box>

        <Divider />

        {/* Specialties */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Specialties
          </Text>
          <Wrap>
            {SPECIALTY_OPTIONS.map((specialty) => (
              <WrapItem key={specialty}>
                <Tag
                  size="lg"
                  variant={specialties.includes(specialty) ? 'solid' : 'outline'}
                  colorScheme={specialties.includes(specialty) ? 'yellow' : 'gray'}
                  cursor="pointer"
                  onClick={() => toggleSpecialty(specialty)}
                >
                  <TagLabel>{specialty}</TagLabel>
                  {specialties.includes(specialty) && (
                    <TagCloseButton onClick={(e) => {
                      e.stopPropagation();
                      toggleSpecialty(specialty);
                    }} />
                  )}
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
        </Box>

        <Divider />

        {/* Service Regions */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Service Regions
          </Text>
          <Wrap>
            {REGION_OPTIONS.map((region) => (
              <WrapItem key={region}>
                <Tag
                  size="lg"
                  variant={regions.includes(region) ? 'solid' : 'outline'}
                  colorScheme={regions.includes(region) ? 'yellow' : 'gray'}
                  cursor="pointer"
                  onClick={() => toggleRegion(region)}
                >
                  <TagLabel>{region}</TagLabel>
                  {regions.includes(region) && (
                    <TagCloseButton onClick={(e) => {
                      e.stopPropagation();
                      toggleRegion(region);
                    }} />
                  )}
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
        </Box>

        <Divider />

        {/* Budget Range */}
        <Box>
          <Text fontWeight="semibold" mb={3} color="black">
            Typical Budget Range (ZMW)
          </Text>
          <SimpleGrid columns={2} spacing={4}>
            <FormControl>
              <FormLabel fontSize="sm">Minimum</FormLabel>
              <Input
                value={budgetRange.min}
                onChange={(e) => setBudgetRange(p => ({ ...p, min: e.target.value }))}
                placeholder="10000"
                type="number"
              />
            </FormControl>
            <FormControl>
              <FormLabel fontSize="sm">Maximum</FormLabel>
              <Input
                value={budgetRange.max}
                onChange={(e) => setBudgetRange(p => ({ ...p, max: e.target.value }))}
                placeholder="100000"
                type="number"
              />
            </FormControl>
          </SimpleGrid>
        </Box>
      </VStack>

      <HStack spacing={4} pt={4}>
        {canSkip && (
          <Button
            variant="ghost"
            onClick={onSkip}
            color="gray.600"
          >
            Skip for now
          </Button>
        )}
        <Button
          size="lg"
          bg="gold.500"
          color="white"
          _hover={{ bg: 'gold.500Hover' }}
          onClick={handleSubmit}
          isLoading={isSubmitting}
          px={8}
        >
          Continue
        </Button>
      </HStack>
    </VStack>
  );
};

export default ServicesStep;
