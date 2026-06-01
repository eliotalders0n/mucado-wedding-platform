import { useState, useEffect } from "react";
import {
  Container,
  Stack,
  Heading,
  Text,
  HStack,
  VStack,
  Avatar,
  Card,
  CardBody,
  CardHeader,
  SimpleGrid,
  Wrap,
  WrapItem,
  Tag,
  Box,
  Flex,
  Spinner,
  Button,
  Divider,
  AspectRatio,
  Image,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  NumberInput,
  NumberInputField,
  useToast,
} from "@chakra-ui/react";
import { StarIcon, ArrowBackIcon } from "@chakra-ui/icons";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  getPublicPlannerProfile,
  createInquiry,
} from "../../firebase/plannerDirectoryFirestore";

export default function PlannerPublicProfile() {
  const { plannerId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [planner, setPlanner] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [inquiry, setInquiry] = useState({
    clientName: "",
    clientEmail: "",
    weddingDate: "",
    estimatedBudget: "",
    guestCount: "",
    message: "",
  });

  useEffect(() => {
    const fetchPlanner = async () => {
      setIsLoading(true);
      const data = await getPublicPlannerProfile(plannerId);
      setPlanner(data);
      setIsLoading(false);
    };
    fetchPlanner();
  }, [plannerId]);

  // Pre-fill inquiry form when user is logged in
  useEffect(() => {
    if (currentUser) {
      setInquiry((prev) => ({
        ...prev,
        clientName: currentUser.displayName || prev.clientName,
        clientEmail: currentUser.email || prev.clientEmail,
      }));
    }
  }, [currentUser]);

  const handleSendInquiry = async (e) => {
    e.preventDefault();

    if (!currentUser) {
      toast({ title: "Please sign in to send an inquiry.", status: "warning", duration: 3000 });
      return;
    }

    if (!inquiry.clientName || !inquiry.clientEmail || !inquiry.message) {
      toast({ title: "Please fill in all required fields.", status: "warning", duration: 3000 });
      return;
    }

    setIsSending(true);
    try {
      const inquiryData = {
        plannerId,
        plannerName: planner.business?.name || "Planner",
        clientId: currentUser.uid,
        clientName: inquiry.clientName,
        clientEmail: inquiry.clientEmail,
        weddingDate: inquiry.weddingDate || null,
        estimatedBudget: inquiry.estimatedBudget || null,
        guestCount: inquiry.guestCount ? Number(inquiry.guestCount) : null,
        message: inquiry.message,
      };

      const result = await createInquiry(inquiryData);

      if (result.success) {
        toast({ title: "Inquiry sent successfully!", description: "The event professional will get back to you.", status: "success", duration: 5000 });
        setInquiry({ clientName: currentUser?.displayName || "", clientEmail: currentUser?.email || "", weddingDate: "", estimatedBudget: "", guestCount: "", message: "" });
      } else {
        toast({ title: "Failed to send inquiry.", description: result.error || "Unknown error", status: "error", duration: 5000 });
      }
    } catch (error) {
      console.error("Error sending inquiry:", error);
      toast({ title: "Failed to send inquiry.", description: error.message, status: "error", duration: 5000 });
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return (
      <Container maxW="7xl" py={16}>
        <Flex justify="center" align="center" minH="300px">
          <VStack spacing={4}>
            <Spinner size="xl" color="gold.500" thickness="3px" />
            <Text color="gray.600">Loading profile...</Text>
          </VStack>
        </Flex>
      </Container>
    );
  }

  if (!planner) {
    return (
      <Container maxW="7xl" py={16}>
        <VStack spacing={4} textAlign="center">
          <Heading size="lg" color="brand.500">Planner Not Found</Heading>
          <Text color="gray.600">This profile may not be public or does not exist.</Text>
          <Button colorScheme="gold" onClick={() => navigate("/planners")}>
            Browse Planners
          </Button>
        </VStack>
      </Container>
    );
  }

  const rating = planner.averageRating || 0;
  const reviews = planner.totalReviews || 0;
  const business = planner.business || {};
  const services = planner.services || {};
  const portfolio = planner.portfolio || {};
  const location = [business.address?.city, business.address?.region].filter(Boolean).join(", ");

  return (
    <Container maxW="7xl" py={8}>
      <Stack spacing={8}>
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          leftIcon={<ArrowBackIcon />}
          onClick={() => navigate("/planners")}
          alignSelf="flex-start"
        >
          Back to Directory
        </Button>

        {/* Header */}
        <Card shadow="lg" variant="outline">
          <CardBody>
            <Flex direction={{ base: "column", md: "row" }} gap={6} align={{ md: "center" }}>
              <Avatar
                size="2xl"
                name={business.name || "Planner"}
                src={portfolio.photos?.[0]?.downloadURL}
                bg="gold.500"
                color="white"
              />
              <VStack align="start" spacing={2} flex={1}>
                <Heading size="lg" color="brand.500">
                  {business.name || "Event Professional"}
                </Heading>
                {business.tagline && (
                  <Text fontSize="lg" color="gray.600">{business.tagline}</Text>
                )}
                <HStack spacing={1}>
                  {Array(5).fill("").map((_, i) => (
                    <StarIcon key={i} boxSize={4} color={i < Math.round(rating) ? "gold.500" : "gray.300"} />
                  ))}
                  <Text fontSize="sm" color="gray.500" ml={1}>
                    {rating.toFixed(1)} ({reviews} review{reviews !== 1 ? "s" : ""})
                  </Text>
                </HStack>
                {location && <Text fontSize="sm" color="gray.500">{location}</Text>}
                {business.yearsInBusiness && (
                  <Text fontSize="sm" color="gray.500">{business.yearsInBusiness} years in business</Text>
                )}
              </VStack>
              <Button
                colorScheme="gold"
                size="lg"
                as="a"
                href="#inquiry"
                alignSelf={{ base: "stretch", md: "center" }}
              >
                Send Inquiry
              </Button>
            </Flex>
          </CardBody>
        </Card>

        {/* About */}
        {business.bio && (
          <Card shadow="lg" variant="outline">
            <CardHeader>
              <Heading size="md" color="elegant.700">About</Heading>
            </CardHeader>
            <CardBody pt={0}>
              <Text color="gray.700" whiteSpace="pre-wrap">{business.bio}</Text>
            </CardBody>
          </Card>
        )}

        {/* Services & Packages */}
        {services.packages?.length > 0 && (
          <Card shadow="lg" variant="outline">
            <CardHeader>
              <Heading size="md" color="elegant.700">Service Packages</Heading>
            </CardHeader>
            <CardBody pt={0}>
              <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
                {services.packages.map((pkg, i) => (
                  <Card key={i} variant="outline">
                    <CardBody>
                      <HStack justify="space-between" mb={2}>
                        <Heading size="sm">{pkg.name}</Heading>
                        {pkg.price && <Text fontWeight="bold" color="gold.600">K{pkg.price}</Text>}
                      </HStack>
                      {pkg.description && <Text fontSize="sm" color="gray.600" mb={2}>{pkg.description}</Text>}
                      {pkg.features && (
                        <Wrap>
                          {(typeof pkg.features === "string" ? pkg.features.split(",") : pkg.features).map((f, j) => (
                            <WrapItem key={j}>
                              <Tag size="sm" variant="subtle" colorScheme="elegant">{f.trim()}</Tag>
                            </WrapItem>
                          ))}
                        </Wrap>
                      )}
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>
            </CardBody>
          </Card>
        )}

        {/* Specialties */}
        {services.specialties?.length > 0 && (
          <Card shadow="lg" variant="outline">
            <CardHeader>
              <Heading size="md" color="elegant.700">Specialties</Heading>
            </CardHeader>
            <CardBody pt={0}>
              <Wrap>
                {services.specialties.map((s) => (
                  <WrapItem key={s}>
                    <Tag size="lg" colorScheme="gold" variant="solid">{s}</Tag>
                  </WrapItem>
                ))}
              </Wrap>
            </CardBody>
          </Card>
        )}

        {/* Portfolio Photos */}
        {portfolio.photos?.length > 0 && (
          <Card shadow="lg" variant="outline">
            <CardHeader>
              <Heading size="md" color="elegant.700">Portfolio</Heading>
            </CardHeader>
            <CardBody pt={0}>
              <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={4}>
                {portfolio.photos.map((photo) => (
                  <Box key={photo.id} borderRadius="xl" overflow="hidden" borderWidth="1px" borderColor="elegant.200">
                    <AspectRatio ratio={1}>
                      <Image
                        src={photo.downloadURL}
                        alt={photo.fileName}
                        objectFit="cover"
                        fallback={
                          <Flex bg="elegant.100" align="center" justify="center">
                            <Spinner size="sm" color="gold.500" />
                          </Flex>
                        }
                      />
                    </AspectRatio>
                  </Box>
                ))}
              </SimpleGrid>
            </CardBody>
          </Card>
        )}

        {/* Testimonials */}
        {portfolio.testimonials?.length > 0 && (
          <Card shadow="lg" variant="outline">
            <CardHeader>
              <Heading size="md" color="elegant.700">Client Reviews</Heading>
            </CardHeader>
            <CardBody pt={0}>
              <VStack spacing={3} align="stretch">
                {portfolio.testimonials.map((t, i) => (
                  <Card key={i} variant="outline" size="sm">
                    <CardBody>
                      <VStack align="start" spacing={1}>
                        <HStack justify="space-between" w="full">
                          <Text fontWeight="semibold" color="brand.600">{t.clientName}</Text>
                          <HStack spacing={1}>
                            {Array(5).fill("").map((_, j) => (
                              <StarIcon key={j} boxSize={3} color={j < t.rating ? "gold.500" : "gray.300"} />
                            ))}
                          </HStack>
                        </HStack>
                        <Text fontSize="sm" color="gray.600" fontStyle="italic">"{t.content}"</Text>
                        {t.weddingDate && (
                          <Text fontSize="xs" color="gray.500">
                            Event: {new Date(t.weddingDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                          </Text>
                        )}
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </VStack>
            </CardBody>
          </Card>
        )}

        <Divider />

        {/* Inquiry Section */}
        <Box id="inquiry">
          {currentUser ? (
            <Card shadow="lg" variant="outline">
              <CardHeader>
                <Heading size="md" color="elegant.700">Send an Inquiry</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <form onSubmit={handleSendInquiry}>
                  <VStack spacing={4}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                      <FormControl isRequired>
                        <FormLabel fontWeight="semibold">Your Name</FormLabel>
                        <Input value={inquiry.clientName} onChange={(e) => setInquiry({ ...inquiry, clientName: e.target.value })} bg="white" />
                      </FormControl>
                      <FormControl isRequired>
                        <FormLabel fontWeight="semibold">Your Email</FormLabel>
                        <Input type="email" value={inquiry.clientEmail} onChange={(e) => setInquiry({ ...inquiry, clientEmail: e.target.value })} bg="white" />
                      </FormControl>
                    </SimpleGrid>
                    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4} w="full">
                      <FormControl>
                        <FormLabel fontWeight="semibold">Event Date</FormLabel>
                        <Input type="date" value={inquiry.weddingDate} onChange={(e) => setInquiry({ ...inquiry, weddingDate: e.target.value })} bg="white" />
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">Estimated Budget</FormLabel>
                        <Select placeholder="Select range" value={inquiry.estimatedBudget} onChange={(e) => setInquiry({ ...inquiry, estimatedBudget: e.target.value })} bg="white">
                          <option value="Under K10,000">Under K10,000</option>
                          <option value="K10,000 - K25,000">K10,000 - K25,000</option>
                          <option value="K25,000 - K50,000">K25,000 - K50,000</option>
                          <option value="K50,000 - K100,000">K50,000 - K100,000</option>
                          <option value="K100,000+">K100,000+</option>
                        </Select>
                      </FormControl>
                      <FormControl>
                        <FormLabel fontWeight="semibold">Guest Count</FormLabel>
                        <NumberInput min={0}>
                          <NumberInputField value={inquiry.guestCount} onChange={(e) => setInquiry({ ...inquiry, guestCount: e.target.value })} placeholder="e.g. 150" bg="white" />
                        </NumberInput>
                      </FormControl>
                    </SimpleGrid>
                    <FormControl isRequired>
                      <FormLabel fontWeight="semibold">Message</FormLabel>
                      <Textarea value={inquiry.message} onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })} placeholder="Tell the professional about your event, requirements, and any questions..." rows={4} bg="white" />
                    </FormControl>
                    <Button type="submit" colorScheme="gold" size="lg" isLoading={isSending} loadingText="Sending..." alignSelf="flex-start">
                      Send Inquiry
                    </Button>
                  </VStack>
                </form>
              </CardBody>
            </Card>
          ) : (
            <Card shadow="lg" variant="outline" bg="elegant.50">
              <CardBody textAlign="center" py={10}>
                <Heading size="md" mb={2} color="brand.500">Interested in this professional?</Heading>
                <Text color="gray.600" mb={6}>Create a free account to send an inquiry</Text>
                <HStack justify="center" spacing={4}>
                  <Button
                    as={RouterLink}
                    to={`/register?intent=client&redirect=/planners/${plannerId}`}
                    colorScheme="gold"
                    size="lg"
                  >
                    Sign Up
                  </Button>
                  <Button
                    as={RouterLink}
                    to={`/login?redirect=/planners/${plannerId}`}
                    variant="outline"
                    colorScheme="brand"
                    size="lg"
                  >
                    Sign In
                  </Button>
                </HStack>
              </CardBody>
            </Card>
          )}
        </Box>
      </Stack>
    </Container>
  );
}
