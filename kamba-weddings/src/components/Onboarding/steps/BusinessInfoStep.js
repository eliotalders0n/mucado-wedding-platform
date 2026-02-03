import { useState } from "react";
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
  HStack,
  InputGroup,
  InputLeftAddon,
  Box,
} from "@chakra-ui/react";

const BusinessInfoStep = ({ onNext, onSkip, onSave, canSkip }) => {
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    email: "",
    phone: "",
    whatsapp: "",
    website: "",
    bio: "",
    yearsInBusiness: "",
    address: {
      city: "",
      region: "",
    },
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        address: { ...prev.address, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSave({ business: formData });
      onNext();
    } catch (error) {
      console.error("Error saving business info:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <VStack spacing={6} py={6} px={4}>
      <VStack spacing={2} textAlign="center">
        <Heading size="lg" color="black">
          Your Business Information
        </Heading>
        <Text color="gray.600">
          Set up your professional profile to attract clients
        </Text>
      </VStack>

      <VStack spacing={5} w="full" maxW="lg">
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
          <FormControl>
            <FormLabel>Business Name</FormLabel>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Elegant Events Zambia"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Years in Business</FormLabel>
            <Select
              name="yearsInBusiness"
              value={formData.yearsInBusiness}
              onChange={handleChange}
              placeholder="Select"
            >
              <option value="0">Just Starting</option>
              <option value="1">1-2 years</option>
              <option value="3">3-5 years</option>
              <option value="6">6-10 years</option>
              <option value="10">10+ years</option>
            </Select>
          </FormControl>
        </SimpleGrid>

        <FormControl>
          <FormLabel>Tagline</FormLabel>
          <Input
            name="tagline"
            value={formData.tagline}
            onChange={handleChange}
            placeholder="e.g., Creating unforgettable moments"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Business Description</FormLabel>
          <Textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Tell potential clients about your services and what makes you unique..."
            rows={3}
          />
        </FormControl>

        <Box w="full">
          <Text fontWeight="semibold" mb={3} color="black">
            Contact Information
          </Text>
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            <FormControl>
              <FormLabel>Business Email</FormLabel>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="business@example.com"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Phone Number</FormLabel>
              <InputGroup>
                <InputLeftAddon>+260</InputLeftAddon>
                <Input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="97XXXXXXX"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel>WhatsApp</FormLabel>
              <InputGroup>
                <InputLeftAddon>+260</InputLeftAddon>
                <Input
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="97XXXXXXX"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel>Website (optional)</FormLabel>
              <Input
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="www.yourwebsite.com"
              />
            </FormControl>
          </SimpleGrid>
        </Box>

        <Box w="full">
          <Text fontWeight="semibold" mb={3} color="black">
            Location
          </Text>
          <SimpleGrid columns={2} spacing={4}>
            <FormControl>
              <FormLabel>City</FormLabel>
              <Select
                name="address.city"
                value={formData.address.city}
                onChange={handleChange}
                placeholder="Select city"
              >
                <option value="Lusaka">Lusaka</option>
                <option value="Ndola">Ndola</option>
                <option value="Kitwe">Kitwe</option>
                <option value="Livingstone">Livingstone</option>
                <option value="Kabwe">Kabwe</option>
                <option value="Chipata">Chipata</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel>Region</FormLabel>
              <Select
                name="address.region"
                value={formData.address.region}
                onChange={handleChange}
                placeholder="Select region"
              >
                <option value="Lusaka">Lusaka Province</option>
                <option value="Copperbelt">Copperbelt Province</option>
                <option value="Southern">Southern Province</option>
                <option value="Central">Central Province</option>
                <option value="Eastern">Eastern Province</option>
                <option value="Northern">Northern Province</option>
                <option value="Western">Western Province</option>
              </Select>
            </FormControl>
          </SimpleGrid>
        </Box>
      </VStack>

      <HStack spacing={4} pt={4}>
        {canSkip && (
          <Button variant="ghost" onClick={onSkip} color="gray.600">
            Skip for now
          </Button>
        )}
        <Button
          size="lg"
          bg="gold.500"
          color="white"
          _hover={{ bg: "gold.500Hover" }}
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

export default BusinessInfoStep;
