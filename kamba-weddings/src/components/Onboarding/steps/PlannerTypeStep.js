import { useState } from 'react';
import {
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Box,
  Icon,
  SimpleGrid,
  List,
  ListItem,
  ListIcon,
  useColorModeValue
} from '@chakra-ui/react';
import { CheckIcon } from '@chakra-ui/icons';
import { FaHeart, FaBriefcase } from 'react-icons/fa';

const PlannerTypeStep = ({ onNext, onSelect, initialValue }) => {
  const [selectedType, setSelectedType] = useState(initialValue || null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const borderColor = useColorModeValue('gray.200', 'gray.600');
  const selectedBg = useColorModeValue('gold.500', 'gold.500');

  const plannerTypes = [
    {
      id: 'one_time',
      icon: FaHeart,
      title: 'Planning My Own Wedding',
      subtitle: 'One-Time Planner',
      description: 'Perfect for couples planning their special day',
      features: [
        'Personal wedding dashboard',
        'Guest list management',
        'Budget tracking',
        'Wedding day timeline',
        'Guest photo sharing portal'
      ]
    },
    {
      id: 'full_time',
      icon: FaBriefcase,
      title: 'Professional Wedding Planner',
      subtitle: 'Full-Time Planner',
      description: 'For professional planners managing multiple clients',
      features: [
        'Manage multiple client weddings',
        'Public professional profile',
        'Service packages & pricing',
        'Portfolio showcase',
        'Business analytics & insights',
        'Client portal sharing'
      ]
    }
  ];

  const handleSelect = (type) => {
    setSelectedType(type);
  };

  const handleContinue = async () => {
    if (!selectedType) return;

    setIsSubmitting(true);
    try {
      await onSelect(selectedType);
      onNext();
    } catch (error) {
      console.error('Error setting planner type:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <VStack spacing={6} py={6} px={4}>
      <VStack spacing={2} textAlign="center">
        <Heading size="lg" color="black">
          How will you use Kamba Weddings?
        </Heading>
        <Text color="gray.600">
          This helps us personalize your experience
        </Text>
      </VStack>

      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full" maxW="2xl">
        {plannerTypes.map((type) => (
          <Box
            key={type.id}
            as="button"
            w="full"
            p={6}
            borderWidth="2px"
            borderRadius="xl"
            borderColor={selectedType === type.id ? selectedBg : borderColor}
            bg={selectedType === type.id ? 'gold.500' : 'white'}
            color={selectedType === type.id ? 'white' : 'inherit'}
            cursor="pointer"
            transition="all 0.2s"
            _hover={{
              borderColor: 'gold.500',
              transform: 'translateY(-2px)',
              shadow: 'lg'
            }}
            onClick={() => handleSelect(type.id)}
            textAlign="left"
          >
            <VStack align="start" spacing={4}>
              <HStack spacing={3}>
                <Box
                  p={3}
                  borderRadius="lg"
                  bg={selectedType === type.id ? 'whiteAlpha.300' : 'gold.100'}
                >
                  <Icon
                    as={type.icon}
                    boxSize={6}
                    color={selectedType === type.id ? 'white' : 'gold.500'}
                  />
                </Box>
                <VStack align="start" spacing={0}>
                  <Text fontWeight="bold" fontSize="lg">
                    {type.subtitle}
                  </Text>
                  <Text
                    fontSize="sm"
                    color={selectedType === type.id ? 'whiteAlpha.800' : 'gray.500'}
                  >
                    {type.title}
                  </Text>
                </VStack>
              </HStack>

              <Text
                fontSize="sm"
                color={selectedType === type.id ? 'whiteAlpha.900' : 'gray.600'}
              >
                {type.description}
              </Text>

              <List spacing={2} fontSize="sm">
                {type.features.map((feature, index) => (
                  <ListItem
                    key={index}
                    display="flex"
                    alignItems="center"
                  >
                    <ListIcon
                      as={CheckIcon}
                      color={selectedType === type.id ? 'white' : 'gold.500'}
                    />
                    <Text color={selectedType === type.id ? 'whiteAlpha.900' : 'gray.700'}>
                      {feature}
                    </Text>
                  </ListItem>
                ))}
              </List>

              {selectedType === type.id && (
                <Box
                  position="absolute"
                  top={3}
                  right={3}
                  p={1}
                  borderRadius="full"
                  bg="white"
                >
                  <Icon as={CheckIcon} color="gold.500" boxSize={4} />
                </Box>
              )}
            </VStack>
          </Box>
        ))}
      </SimpleGrid>

      <Button
        size="lg"
        bg="gold.500"
        color="white"
        _hover={{ bg: 'gold.600' }}
        onClick={handleContinue}
        isDisabled={!selectedType}
        isLoading={isSubmitting}
        px={12}
        mt={4}
      >
        Continue
      </Button>

      <Text fontSize="sm" color="gray.500" textAlign="center">
        You can change this later in your settings
      </Text>
    </VStack>
  );
};

export default PlannerTypeStep;
