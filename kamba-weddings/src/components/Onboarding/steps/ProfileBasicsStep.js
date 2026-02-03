import { useState } from 'react';
import {
  VStack,
  Heading,
  Text,
  Button,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  SimpleGrid,
  HStack
} from '@chakra-ui/react';

const ProfileBasicsStep = ({ onNext, onSkip, onSave, plannerType, canSkip }) => {
  const [formData, setFormData] = useState({
    bio: '',
    location: '',
    preferredContactMethod: 'email',
    weddingDate: '',
    partnerName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave(formData);
      onNext();
    } catch (error) {
      console.error('Error saving profile:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isOneTime = plannerType === 'one_time';

  return (
    <VStack spacing={6} py={6} px={4}>
      <VStack spacing={2} textAlign="center">
        <Heading size="lg" color="black">
          Tell us about yourself
        </Heading>
        <Text color="gray.600">
          {isOneTime
            ? 'Share some details about you and your upcoming wedding'
            : 'Let us know a bit about you'}
        </Text>
      </VStack>

      <VStack spacing={5} w="full" maxW="md">
        <FormControl>
          <FormLabel>Short Bio</FormLabel>
          <Textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder={isOneTime
              ? "Tell us about your love story..."
              : "Tell us about yourself..."}
            rows={3}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Location</FormLabel>
          <Select
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Select your location"
          >
            <option value="Lusaka">Lusaka</option>
            <option value="Copperbelt">Copperbelt</option>
            <option value="Livingstone">Livingstone</option>
            <option value="Ndola">Ndola</option>
            <option value="Kitwe">Kitwe</option>
            <option value="Kabwe">Kabwe</option>
            <option value="Chipata">Chipata</option>
            <option value="Other">Other</option>
          </Select>
        </FormControl>

        <FormControl>
          <FormLabel>Preferred Contact Method</FormLabel>
          <Select
            name="preferredContactMethod"
            value={formData.preferredContactMethod}
            onChange={handleChange}
          >
            <option value="email">Email</option>
            <option value="phone">Phone Call</option>
            <option value="whatsapp">WhatsApp</option>
          </Select>
        </FormControl>

        {isOneTime && (
          <>
            <SimpleGrid columns={2} spacing={4} w="full">
              <FormControl>
                <FormLabel>Wedding Date</FormLabel>
                <Input
                  name="weddingDate"
                  type="date"
                  value={formData.weddingDate}
                  onChange={handleChange}
                />
              </FormControl>

              <FormControl>
                <FormLabel>Partner's Name</FormLabel>
                <Input
                  name="partnerName"
                  value={formData.partnerName}
                  onChange={handleChange}
                  placeholder="Your partner's name"
                />
              </FormControl>
            </SimpleGrid>
          </>
        )}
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
          _hover={{ bg: 'gold.600' }}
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

export default ProfileBasicsStep;
