import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Stack,
  Text,
  useColorModeValue,
  SimpleGrid,
  Icon,
  HStack,
  VStack,
  List,
  ListItem,
  ListIcon,
  Card,
  CardBody,
  CardHeader,
  Badge,
  Avatar,
} from "@chakra-ui/react";
import {
  CheckCircleIcon,
  StarIcon,
  SunIcon,
  SettingsIcon,
  ViewIcon,
  TimeIcon,
  AddIcon,
  CalendarIcon,
  LinkIcon,
  ArrowForwardIcon,
} from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  limit,
} from "firebase/firestore";

const features = [
  {
    title: "Expert Bridal Styling",
    text: "Kamba leads styling, gowns, makeup, nails, and hair services with glamorous expertise.",
    icon: StarIcon,
  },
  {
    title: "Digital Planning Tools",
    text: "Comprehensive planning with checklist, budget tracking, and guest management.",
    icon: SettingsIcon,
  },
  {
    title: "Revolutionary Guest Portal",
    text: "Live photo sharing, real-time timeline updates, QR code access, and instant memory creation for all your guests.",
    icon: LinkIcon,
  },
  {
    title: "Wedding Memory Albums",
    text: "Curated post-wedding albums and thank-you notes powered by technology.",
    icon: CheckCircleIcon,
  },
];

const portalFeatures = [
  {
    title: "Live Photo Gallery",
    description:
      "Guests can view and upload photos instantly during your celebration with AI-powered organization",
    icon: ViewIcon,
    color: "brand",
    benefits: [
      "Real-time photo sharing",
      "AI categorization",
      "Professional curation",
      "High-res downloads",
      "Instant backup",
      "Mobile optimized",
    ],
  },
  {
    title: "Interactive Timeline",
    description:
      "Live wedding schedule with push notifications and location tracking",
    icon: TimeIcon,
    color: "gold",
    benefits: [
      "Live event updates",
      "Push notifications",
      "Location mapping",
      "Real-time status",
      "Guest messaging",
      "Weather updates",
    ],
  },
  {
    title: "Memory Sharing",
    description:
      "Guests easily upload photos, videos, and messages with one-click simplicity",
    icon: AddIcon,
    color: "elegant",
    benefits: [
      "One-click uploads",
      "Video sharing",
      "Voice messages",
      "Guest attribution",
      "Instant processing",
      "Cloud storage",
    ],
  },
  {
    title: "Digital Wedding Album",
    description:
      "AI-powered album creation with professional layouts and automatic thank-you note generation",
    icon: CalendarIcon,
    color: "purple",
    benefits: [
      "AI auto-generation",
      "Professional templates",
      "Custom thank you cards",
      "Shareable links",
      "Print options",
      "Social media ready",
    ],
  },
];

const services = [
  {
    title: "Bridal Styling",
    price: "From K2,500",
    description: "Complete bridal styling consultation and coordination",
    features: [
      "Personal styling consultation",
      "Bridal vision board",
      "Style coordination",
      "Fitting appointments",
    ],
    color: "brand",
  },
  {
    title: "Wedding Gowns",
    price: "From K5,000",
    description: "Premium wedding gown selection and customization",
    features: [
      "Gown consultation",
      "Custom alterations",
      "Fitting sessions",
      "Delivery & pickup",
    ],
    color: "gold",
  },
  {
    title: "Makeup & Hair",
    price: "From K1,800",
    description: "Professional bridal makeup and hairstyling",
    features: [
      "Makeup trial",
      "Wedding day makeup",
      "Hair styling",
      "Touch-up kit",
    ],
    color: "brand",
  },
  {
    title: "Nails & Beauty",
    price: "From K800",
    description: "Complete nail care and beauty treatments",
    features: [
      "Manicure & pedicure",
      "Nail art design",
      "Beauty treatments",
      "Pre-wedding care",
    ],
    color: "gold",
  },
];

const testimonials = [
  {
    name: "Thandiwe & Chileshe",
    role: "Happy Couple",
    avatar: "https://bit.ly/dan-abramov",
    content:
      "Kamba Weddings made our dream a reality. The attention to detail and digital tools were a lifesaver!",
  },
  {
    name: "Mutale & Bwalya",
    role: "Newlyweds",
    avatar: "https://bit.ly/kent-c-dodds",
    content:
      "The bridal styling was exceptional. I felt like a queen on my wedding day. Thank you, Kamba!",
  },
  {
    name: "Aisha & David",
    role: "Grateful Couple",
    avatar: "https://bit.ly/ryan-florence",
    content:
      "Planning was seamless and stress-free. We loved the guest experience features.",
  },
];

const Feature = ({ title, text, icon }) => {
  return (
    <Stack
      p={6}
      borderWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      rounded="lg"
      bg={useColorModeValue("white", "gray.800")}
      shadow="lg"
      align="center"
      textAlign="center"
    >
      <Flex
        w={16}
        h={16}
        align={"center"}
        justify={"center"}
        color={"white"}
        rounded={"full"}
        bg={"gold.500"}
        mb={1}
      >
        <Icon as={icon} w={10} h={10} />
      </Flex>
      <Text fontWeight={600}>{title}</Text>
      <Text color={useColorModeValue("gray.600", "gray.400")}>{text}</Text>
    </Stack>
  );
};

const TestimonialCard = ({ testimonial }) => (
  <Card>
    <CardBody>
      <VStack spacing={4} align="start">
        <HStack>
          <Avatar name={testimonial.name} src={testimonial.avatar} />
          <Box>
            <Text fontWeight="bold">{testimonial.name}</Text>
            <Text fontSize="sm" color="gray.500">
              {testimonial.role}
            </Text>
          </Box>
        </HStack>
        <Text fontStyle="italic">"{testimonial.content}"</Text>
      </VStack>
    </CardBody>
  </Card>
);

const PortalFeatureCard = ({ feature }) => (
  <Card
    shadow="xl"
    borderWidth="1px"
    borderColor={`${feature.color}.200`}
    _hover={{ transform: "translateY(-4px)" }}
    transition="all 0.3s"
  >
    <CardBody p={8}>
      <VStack spacing={6} align="start">
        <Flex>
          <Flex
            w={16}
            h={16}
            align="center"
            justify="center"
            color="white"
            rounded="full"
            bg={`${feature.color}.500`}
            mb={1}
          >
            <Icon as={feature.icon} w={8} h={8} />
          </Flex>
        </Flex>

        <VStack align="start" spacing={3}>
          <Heading size="md" color={`${feature.color}.600`}>
            {feature.title}
          </Heading>
          <Text color="gray.600" fontSize="md">
            {feature.description}
          </Text>
        </VStack>

        <Box>
          <Text fontWeight="semibold" mb={3} color="gray.700">
            Key Benefits:
          </Text>
          <List spacing={2}>
            {feature.benefits.map((benefit, idx) => (
              <ListItem key={idx} fontSize="sm">
                <ListIcon as={CheckCircleIcon} color={`${feature.color}.500`} />
                {benefit}
              </ListItem>
            ))}
          </List>
        </Box>
      </VStack>
    </CardBody>
  </Card>
);

function PortalFeaturesSection() {
  return (
    <Box bg="white" py={20}>
      <Container maxW="7xl">
        <VStack spacing={16} align="stretch">
          {/* Section Header */}
          <Box textAlign="center">
            <Badge
              colorScheme="gold"
              variant="subtle"
              fontSize="sm"
              mb={4}
              px={4}
              py={1}
            >
              GUEST PORTAL EXPERIENCE
            </Badge>
            <Heading size="2xl" color="brand.500" mb={6}>
              Revolutionary Guest Experience
            </Heading>
            <Text fontSize="xl" color="gray.600" maxW="3xl" mx="auto">
              Africa's most advanced wedding guest portal transforms
              celebrations into interactive experiences. Real-time photo
              sharing, live timeline updates, QR code access, and AI-powered
              memory creation - all designed to connect every guest to your
              special moments.
            </Text>
          </Box>

          {/* Portal Demo Preview */}
          <Box bg="gray.50" rounded="2xl" p={10} textAlign="center">
            <VStack spacing={8}>
              <HStack justify="center" spacing={6} mb={4} flexWrap="wrap">
                <Badge
                  colorScheme="brand"
                  variant="solid"
                  fontSize="lg"
                  px={6}
                  py={2}
                >
                  📱 Mobile Optimized
                </Badge>
                <Badge
                  colorScheme="gold"
                  variant="solid"
                  fontSize="lg"
                  px={6}
                  py={2}
                >
                  🔗 QR Code Access
                </Badge>
                <Badge
                  colorScheme="elegant"
                  variant="solid"
                  fontSize="lg"
                  px={6}
                  py={2}
                >
                  ⚡ Real-time Updates
                </Badge>
                <Badge
                  colorScheme="purple"
                  variant="solid"
                  fontSize="lg"
                  px={6}
                  py={2}
                >
                  🤖 AI Powered
                </Badge>
              </HStack>

              <VStack spacing={4}>
                <Heading size="lg" color="gray.700">
                  "Welcome to Sarah & John's Wedding Portal!"
                </Heading>
                <Text fontSize="md" color="gray.600" maxW="lg">
                  Live demo showing real guest engagement from an active wedding
                  celebration
                </Text>
              </VStack>

              <SimpleGrid
                columns={{ base: 2, md: 4 }}
                spacing={6}
                maxW="3xl"
                mx="auto"
              >
                <Box
                  bg="white"
                  p={6}
                  rounded="xl"
                  shadow="lg"
                  border="2px"
                  borderColor="brand.100"
                >
                  <Text fontSize="3xl" fontWeight="bold" color="brand.600">
                    247
                  </Text>
                  <Text fontSize="sm" color="gray.600" fontWeight="semibold">
                    Photos Shared
                  </Text>
                  <Text fontSize="xs" color="green.500">
                    +15 in last hour
                  </Text>
                </Box>
                <Box
                  bg="white"
                  p={6}
                  rounded="xl"
                  shadow="lg"
                  border="2px"
                  borderColor="gold.100"
                >
                  <Text fontSize="3xl" fontWeight="bold" color="gold.600">
                    89
                  </Text>
                  <Text fontSize="sm" color="gray.600" fontWeight="semibold">
                    Active Guests
                  </Text>
                  <Text fontSize="xs" color="green.500">
                    95% participation
                  </Text>
                </Box>
                <Box
                  bg="white"
                  p={6}
                  rounded="xl"
                  shadow="lg"
                  border="2px"
                  borderColor="elegant.100"
                >
                  <Text fontSize="3xl" fontWeight="bold" color="elegant.600">
                    12
                  </Text>
                  <Text fontSize="sm" color="gray.600" fontWeight="semibold">
                    Live Events
                  </Text>
                  <Text fontSize="xs" color="blue.500">
                    Next: Reception
                  </Text>
                </Box>
                <Box
                  bg="white"
                  p={6}
                  rounded="xl"
                  shadow="lg"
                  border="2px"
                  borderColor="purple.100"
                >
                  <Text fontSize="3xl" fontWeight="bold" color="purple.600">
                    3
                  </Text>
                  <Text fontSize="sm" color="gray.600" fontWeight="semibold">
                    Albums Created
                  </Text>
                  <Text fontSize="xs" color="purple.500">
                    Auto-generated
                  </Text>
                </Box>
              </SimpleGrid>

              <Box
                bg="white"
                p={6}
                rounded="xl"
                shadow="md"
                maxW="2xl"
                mx="auto"
              >
                <Text fontSize="sm" color="gray.600" mb={2}>
                  Latest Activity:
                </Text>
                <VStack spacing={2}>
                  <Text fontSize="sm" color="gray.700">
                    <Text as="span" fontWeight="bold" color="brand.600">
                      Emma
                    </Text>{" "}
                    uploaded 8 photos from the ceremony
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    <Text as="span" fontWeight="bold" color="gold.600">
                      Michael
                    </Text>{" "}
                    shared a video message
                  </Text>
                  <Text fontSize="sm" color="gray.700">
                    <Text as="span" fontWeight="bold" color="elegant.600">
                      Reception
                    </Text>{" "}
                    starting in 30 minutes
                  </Text>
                </VStack>
              </Box>
            </VStack>
          </Box>

          {/* Feature Cards */}
          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={8}>
            {portalFeatures.map((feature, index) => (
              <PortalFeatureCard key={index} feature={feature} />
            ))}
          </SimpleGrid>

          {/* Portal Value Proposition */}
          <Box
            bg="gradient-to-r from-gold.50 to-brand.50"
            rounded="2xl"
            p={12}
            textAlign="center"
          >
            <VStack spacing={8}>
              <VStack spacing={4}>
                <Badge
                  colorScheme="gold"
                  variant="solid"
                  fontSize="md"
                  px={4}
                  py={1}
                >
                  ✨ EXCLUSIVE ADVANTAGE
                </Badge>
                <Heading size="xl" color="brand.700">
                  Why Our Portal Changes Everything
                </Heading>
                <Text fontSize="lg" color="gray.700" maxW="4xl">
                  Traditional weddings lose 70% of guest photos forever. Our
                  portal captures every moment, creating a complete digital
                  memory that lasts a lifetime.
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10} maxW="5xl">
                <VStack spacing={4} p={6} bg="white" rounded="xl" shadow="lg">
                  <Box bg="green.500" rounded="full" p={3}>
                    <Text fontSize="2xl"></Text>
                  </Box>
                  <Heading size="md" color="gray.700">
                    Traditional Weddings
                  </Heading>
                  <List spacing={2} fontSize="sm" color="gray.600">
                    <ListItem>• Photos scattered across phones</ListItem>
                    <ListItem>• Guests forget to share memories</ListItem>
                    <ListItem>• No real-time connection</ListItem>
                    <ListItem>• Missing precious moments</ListItem>
                  </List>
                </VStack>

                <VStack
                  spacing={4}
                  p={6}
                  bg="gradient-to-b from-gold.400 to-brand.500"
                  rounded="xl"
                  shadow="xl"
                  color="blackAlpha.800"
                >
                  <Box bg="green.200" rounded="full" p={3}>
                    <Text fontSize="2xl"></Text>
                  </Box>
                  <Heading size="md" color="blackAlpha.700">
                    Kamba Portal
                  </Heading>
                  <List spacing={2} fontSize="sm">
                    <ListItem>• All photos in one place instantly</ListItem>
                    <ListItem>• 95% guest participation rate</ListItem>
                    <ListItem>• Live celebration updates</ListItem>
                    <ListItem>• AI-generated photo albums</ListItem>
                  </List>
                </VStack>

                <VStack spacing={4} p={6} bg="white" rounded="xl" shadow="lg">
                  <Box bg="green.800" rounded="full" p={3}>
                    <Text fontSize="2xl"></Text>
                  </Box>
                  <Heading size="md" color="gray.700">
                    The Results
                  </Heading>
                  <List spacing={2} fontSize="sm" color="gray.600">
                    <ListItem>• 5x more photos collected</ListItem>
                    <ListItem>• 100% guest engagement</ListItem>
                    <ListItem>• Complete digital memory</ListItem>
                    <ListItem>• Automatic thank-you cards</ListItem>
                  </List>
                </VStack>
              </SimpleGrid>
            </VStack>
          </Box>

          {/* How It Works */}
          <Box bg="brand.50" rounded="2xl" p={10}>
            <VStack spacing={8}>
              <Heading size="lg" color="brand.600" textAlign="center">
                How the Portal Works
              </Heading>

              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
                <VStack spacing={4} textAlign="center">
                  <Box
                    bg="brand.500"
                    rounded="full"
                    w={12}
                    h={12}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text color="white" fontWeight="bold" fontSize="xl">
                      1
                    </Text>
                  </Box>
                  <Heading size="md" color="brand.600">
                    Share Portal Link
                  </Heading>
                  <Text color="gray.600">
                    Send guests the portal link or QR code before your wedding
                  </Text>
                </VStack>

                <VStack spacing={4} textAlign="center">
                  <Box
                    bg="gold.500"
                    rounded="full"
                    w={12}
                    h={12}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text color="white" fontWeight="bold" fontSize="xl">
                      2
                    </Text>
                  </Box>
                  <Heading size="md" color="gold.600">
                    Live Participation
                  </Heading>
                  <Text color="gray.600">
                    Guests access timeline, upload photos, and get real-time
                    updates
                  </Text>
                </VStack>

                <VStack spacing={4} textAlign="center">
                  <Box
                    bg="elegant.500"
                    rounded="full"
                    w={12}
                    h={12}
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text color="white" fontWeight="bold" fontSize="xl">
                      3
                    </Text>
                  </Box>
                  <Heading size="md" color="elegant.600">
                    Curated Memories
                  </Heading>
                  <Text color="gray.600">
                    We create beautiful albums and thank you notes from shared
                    content
                  </Text>
                </VStack>
              </SimpleGrid>
            </VStack>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}

function BridalServicesSection() {
  return (
    <Box
      id="services-section"
      bg={useColorModeValue("gray.50", "gray.900")}
      py={20}
    >
      <Container maxW={"7xl"}>
        <VStack spacing={12} align="stretch">
          <Box textAlign="center">
            <Heading size="2xl" color="brand.500" mb={4}>
              Bridal Services
            </Heading>
            <Text fontSize="lg" color="gray.600">
              Expert bridal styling and beauty services for your perfect day.
            </Text>
          </Box>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={10}>
            {services.map((service, index) => (
              <Card key={index} shadow="xl" borderWidth="1px">
                <CardHeader>
                  <Flex justify="space-between" align="center">
                    <Heading size="md" color={`${service.color}.600`}>
                      {service.title}
                    </Heading>
                    <Badge
                      colorScheme={service.color}
                      variant="solid"
                      fontSize="md"
                      px={3}
                      py={1}
                      rounded="full"
                    >
                      {service.price}
                    </Badge>
                  </Flex>
                </CardHeader>
                <CardBody>
                  <Text color="gray.600" mb={6}>
                    {service.description}
                  </Text>
                  <List spacing={3}>
                    {service.features.map((feature, idx) => (
                      <ListItem key={idx}>
                        <ListIcon
                          as={CheckCircleIcon}
                          color={`${service.color}.500`}
                        />
                        {feature}
                      </ListItem>
                    ))}
                  </List>
                </CardBody>
              </Card>
            ))}
          </SimpleGrid>

          <Box
            bg="brand.500"
            p={10}
            rounded="xl"
            textAlign="center"
            color="white"
          >
            <Heading size="lg" mb={4}>
              The Ultimate Bridal Experience
            </Heading>
            <Text fontSize="lg" mb={6}>
              Combine all services for a seamless and luxurious bridal journey
              with special package pricing.
            </Text>
            <Button
              as={RouterLink}
              to="/register"
              colorScheme="gold"
              size="lg"
              px={10}
            >
              Request a Quote
            </Button>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}

export default function Home() {
  const [portalWeddingId, setPortalWeddingId] = useState(null);

  useEffect(() => {
    const fetchWeddingId = async () => {
      const db = getFirestore();
      const weddingsRef = collection(db, "weddings");
      const q = query(weddingsRef, limit(1));
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        setPortalWeddingId(snapshot.docs[0].id);
      }
    };
    fetchWeddingId();
  }, []);

  return (
    <Box>
      <Container maxW={"7xl"}>
        <Stack
          align={"center"}
          spacing={{ base: 8, md: 10 }}
          py={{ base: 20, md: 28 }}
          direction={{ base: "column-reverse", md: "row" }}
        >
          <Stack flex={1} spacing={{ base: 5, md: 10 }}>
            <Heading
              lineHeight={1.1}
              fontWeight={600}
              fontSize={{ base: "3xl", sm: "4xl", lg: "6xl" }}
            >
              <Text
                as={"span"}
                position={"relative"}
                _after={{
                  content: "''",
                  width: "full",
                  height: "30%",
                  position: "absolute",
                  bottom: 1,
                  left: 0,
                  bg: "gold.400",
                  zIndex: -1,
                }}
              >
                Kamba Weddings
              </Text>
              <br />
              <Text as={"span"} color={"brand.500"}>
                Your Digital Wedding Planner
              </Text>
            </Heading>
            <Text color={"gray.500"} fontSize={{ base: "md", lg: "lg" }}>
              The premier digital-first wedding experience in Zambia. Expert
              bridal styling meets our revolutionary guest portal technology for
              unforgettable celebrations.
            </Text>
            <Stack
              spacing={{ base: 4, sm: 6 }}
              direction={{ base: "column", sm: "row" }}
            >
              <Button
                as={RouterLink}
                to="/register"
                rounded={"full"}
                size={"lg"}
                px={6}
                colorScheme={"gold"}
              >
                Start Planning
              </Button>
              <Button
                as="a"
                href="#services-section"
                rounded={"full"}
                size={"lg"}
                px={6}
                variant={"outline"}
                colorScheme={"brand"}
              >
                View Services
              </Button>
            </Stack>
          </Stack>
          <Flex
            flex={1}
            justify={"center"}
            align={"center"}
            position={"relative"}
            w={"full"}
          >
            <Card shadow="2xl" rounded="2xl">
              <CardBody>
                <VStack spacing={4}>
                  <Heading size="sm">Plan Your Perfect Day</Heading>
                  <Box w="full" p={4} bg="gray.100" rounded="lg">
                    <HStack justify="space-between">
                      <Text fontWeight="bold">Tasks</Text>
                      <Badge colorScheme="green">3/10 Done</Badge>
                    </HStack>
                    <Text fontSize="sm" color="gray.500">
                      Book venue, photographer...
                    </Text>
                  </Box>
                  <Box w="full" p={4} bg="gray.100" rounded="lg">
                    <HStack justify="space-between">
                      <Text fontWeight="bold">Budget</Text>
                      <Text color="green.500" fontWeight="bold">
                        K12,500 Left
                      </Text>
                    </HStack>
                    <Text fontSize="sm" color="gray.500">
                      Venue, Catering, Dress...
                    </Text>
                  </Box>
                  <Box w="full" p={4} bg="gray.100" rounded="lg">
                    <HStack justify="space-between">
                      <Text fontWeight="bold">Guests</Text>
                      <Badge colorScheme="blue">120 Attending</Badge>
                    </HStack>
                    <Text fontSize="sm" color="gray.500">
                      80% Responded
                    </Text>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          </Flex>
        </Stack>
      </Container>

      <Box bg={useColorModeValue("gray.50", "gray.900")} py={20}>
        <Container maxW={"6xl"}>
          <Stack
            spacing={4}
            as={Container}
            maxW={"3xl"}
            textAlign={"center"}
            mb={12}
          >
            <Heading fontSize={"3xl"} color={"brand.500"}>
              A Complete Digital Wedding Experience
            </Heading>
            <Text color={"gray.600"} fontSize={"xl"}>
              From planning to our interactive guest portal, we revolutionize
              every moment of your celebration.
            </Text>
          </Stack>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={10}>
            {features.map((feature) => (
              <Feature key={feature.title} {...feature} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Enhanced Portal Hero Section */}
      <Box bg="gradient-to-br from-brand.50 via-gold.25 to-elegant.50" py={24}>
        <Container maxW="7xl">
          <VStack spacing={16}>
            <VStack spacing={6} textAlign="center">
              <Badge
                colorScheme="gold"
                variant="solid"
                fontSize="lg"
                px={6}
                py={2}
                rounded="full"
              >
                🌟 REVOLUTIONARY FEATURE
              </Badge>
              <Heading size="3xl" color="brand.600" maxW="4xl">
                Transform Your Wedding with Our Interactive Guest Portal
              </Heading>
              <Text fontSize="2xl" color="gray.700" maxW="4xl">
                The most advanced wedding guest experience platform in Africa.
                Real-time photo sharing, live updates, and instant memory
                creation - all accessible via QR code.
              </Text>
            </VStack>

            <SimpleGrid
              columns={{ base: 1, md: 2, lg: 4 }}
              spacing={8}
              w="full"
            >
              <VStack
                spacing={4}
                p={8}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
              >
                <Box bg="brand.500" rounded="full" p={4}>
                  <Icon as={ViewIcon} boxSize={8} color="white" />
                </Box>
                <Heading size="md" color="brand.600">
                  Instant Photo Sharing
                </Heading>
                <Text color="gray.600">
                  Guests upload photos instantly during your ceremony and
                  reception
                </Text>
                <Badge colorScheme="brand" variant="outline">
                  Live Gallery
                </Badge>
              </VStack>

              <VStack
                spacing={4}
                p={8}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
              >
                <Box bg="gold.500" rounded="full" p={4}>
                  <Icon as={TimeIcon} boxSize={8} color="white" />
                </Box>
                <Heading size="md" color="gold.600">
                  Real-Time Timeline
                </Heading>
                <Text color="gray.600">
                  Live updates keep everyone informed of the celebration
                  schedule
                </Text>
                <Badge colorScheme="gold" variant="outline">
                  Live Updates
                </Badge>
              </VStack>

              <VStack
                spacing={4}
                p={8}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
              >
                <Box bg="elegant.500" rounded="full" p={4}>
                  <Icon as={LinkIcon} boxSize={8} color="white" />
                </Box>
                <Heading size="md" color="elegant.600">
                  QR Code Access
                </Heading>
                <Text color="gray.600">
                  Simple QR code gives instant access - no apps or downloads
                  needed
                </Text>
                <Badge colorScheme="purple" variant="outline">
                  Mobile Optimized
                </Badge>
              </VStack>

              <VStack
                spacing={4}
                p={8}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
              >
                <Box bg="purple.500" rounded="full" p={4}>
                  <Icon as={CalendarIcon} boxSize={8} color="white" />
                </Box>
                <Heading size="md" color="purple.600">
                  Auto-Generated Albums
                </Heading>
                <Text color="gray.600">
                  Beautiful wedding albums created automatically from guest
                  photos
                </Text>
                <Badge colorScheme="purple" variant="outline">
                  AI Powered
                </Badge>
              </VStack>
            </SimpleGrid>

            <HStack spacing={6}>
              <Button
                as={RouterLink}
                to={portalWeddingId ? `/portal/${portalWeddingId}` : "#"}
                colorScheme="brand"
                size="xl"
                px={12}
                py={8}
                fontSize="xl"
                rightIcon={<ArrowForwardIcon />}
                isDisabled={!portalWeddingId}
                _hover={{ transform: "translateY(-3px)", boxShadow: "2xl" }}
              >
                Experience Portal Demo
              </Button>
              <Button
                as={RouterLink}
                to="/register"
                variant="outline"
                colorScheme="brand"
                size="xl"
                px={10}
                py={8}
                fontSize="xl"
                border="3px solid"
                _hover={{ bg: "brand.50", transform: "translateY(-3px)" }}
              >
                Start Your Wedding Portal
              </Button>
            </HStack>
          </VStack>
        </Container>
      </Box>

      <PortalFeaturesSection />

      <BridalServicesSection />

      <Box py={20}>
        <Container maxW={"6xl"}>
          <Stack
            spacing={4}
            as={Container}
            maxW={"3xl"}
            textAlign={"center"}
            mb={12}
          >
            <Heading fontSize={"3xl"} color={"brand.500"}>
              Loved by Couples Across Zambia
            </Heading>
          </Stack>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      <Box bg="gray.200" color="white" py={20}>
        <Container maxW={"7xl"}>
          <VStack spacing={12} align="center" textAlign="center">
            <VStack spacing={6}>
              <Badge
                colorScheme="gold"
                variant="solid"
                fontSize="md"
                bg={"blackAlpha.500"}
                px={6}
                py={2}
              >
                Try it now
              </Badge>
              <Heading
                fontSize={"4xl"}
                fontWeight="bold"
                color={"blackAlpha.700"}
              >
                Experience the Portal Yourself
              </Heading>
              <Text
                fontSize={"xl"}
                maxW="3xl"
                opacity={0.9}
                color={"blackAlpha.700"}
              >
                See how our interactive wedding portal brings guests together.
                View live photos, follow the timeline, and experience the magic
                of connected celebration.
              </Text>
            </VStack>

            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              spacing={8}
              w="full"
              maxW="4xl"
            >
              <VStack spacing={3} p={6} bg="blackAlpha.800" rounded="xl">
                <Icon as={ViewIcon} boxSize={8} color="gold.200" />
                <Heading size="md">Live Gallery</Heading>
                <Text fontSize="sm" opacity={0.9}>
                  Browse real wedding photos
                </Text>
              </VStack>
              <VStack spacing={3} p={6} bg="blackAlpha.800" rounded="xl">
                <Icon as={TimeIcon} boxSize={8} color="gold.200" />
                <Heading size="md">Event Timeline</Heading>
                <Text fontSize="sm" opacity={0.9}>
                  Follow the wedding schedule
                </Text>
              </VStack>
              <VStack spacing={3} p={6} bg="blackAlpha.800" rounded="xl">
                <Icon as={AddIcon} boxSize={8} color="gold.200" />
                <Heading size="md">Memory Sharing</Heading>
                <Text fontSize="sm" opacity={0.9}>
                  Upload and share moments
                </Text>
              </VStack>
            </SimpleGrid>

            <HStack spacing={6}>
              <Button
                as={RouterLink}
                to={portalWeddingId ? `/portal/${portalWeddingId}` : "#"}
                colorScheme={"gold"}
                size={"lg"}
                px={10}
                py={6}
                fontSize="lg"
                rightIcon={<ArrowForwardIcon />}
                isDisabled={!portalWeddingId}
                _hover={{ transform: "translateY(-2px)", boxShadow: "xl" }}
              >
                Try the Portal
              </Button>
              <Button
                as={RouterLink}
                to="/register"
                variant="outline"
                bg={"blackAlpha.700"}
                color={"white"}
                size={"lg"}
                px={8}
                py={6}
                fontSize="lg"
                border="2px solid"
                borderColor="whiteAlpha.400"
                _hover={{ bg: "blackAlpha.900", transform: "translateY(-2px)" }}
              >
                Start Planning
              </Button>
            </HStack>

            {!portalWeddingId && (
              <Text fontSize="sm" opacity={0.7}>
                Demo portal is loading... Please try again in a moment.
              </Text>
            )}
          </VStack>
        </Container>
      </Box>

      <Box bg={useColorModeValue("brand.700", "brand.900")} color="white">
        <Container maxW={"5xl"} py={20}>
          <Stack
            direction={{ base: "column", md: "row" }}
            spacing={8}
            align={"center"}
            justify={"space-between"}
            textAlign={{ base: "center", md: "left" }}
          >
            <VStack align={{ base: "center", md: "start" }} spacing={4}>
              <Heading size={"lg"}>Ready to Plan Your Dream Wedding?</Heading>
              <Text fontSize={"lg"}>
                Join couples who trust Kamba Weddings for their special day.
              </Text>
            </VStack>
            <Stack direction={{ base: "column", sm: "row" }} spacing={4}>
              <Button
                as={RouterLink}
                to="/register"
                colorScheme={"gold"}
                size={"lg"}
                px={10}
              >
                Get Started Today
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
