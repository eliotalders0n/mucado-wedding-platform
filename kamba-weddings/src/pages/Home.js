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
  Card,
  CardBody,
  Badge,
  Avatar,
} from "@chakra-ui/react";
import {
  CheckCircleIcon,
  StarIcon,
  SettingsIcon,
  ViewIcon,
  TimeIcon,
  CalendarIcon,
  LinkIcon,
  ArrowForwardIcon,
  CheckIcon,
  LockIcon,
  UnlockIcon,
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

const pricingPlans = [
  {
    name: "Starter",
    price: "K1,000",
    description: "Perfect for couples starting their wedding journey",
    features: [
      "Planning Dashboard Access",
      "Basic Checklist Management",
      "Budget Tracking Tools",
      "Guest List Management",
      "Mobile-Responsive Design",
    ],
    icon: SettingsIcon,
    colorScheme: "gray",
    popular: false,
  },
  {
    name: "Basic",
    price: "K2,500",
    description: "Enhanced planning with beautiful wedding cards",
    features: [
      "Everything in Starter",
      "Custom Wedding Cards",
      "Digital Invitations",
      "RSVP Management",
      "Advanced Task Categories",
      "Budget Analytics",
    ],
    icon: StarIcon,
    colorScheme: "brand",
    popular: true,
  },
  {
    name: "Pro",
    price: "K3,200",
    description: "The complete wedding experience with guest portal",
    features: [
      "Everything in Basic",
      "Interactive Guest Portal",
      "Real-Time Photo Sharing",
      "QR Code Access",
      "Live Timeline Updates",
      "Auto-Generated Albums",
      "Priority Support",
    ],
    icon: UnlockIcon,
    colorScheme: "gold",
    popular: false,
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
      p={{ base: 4, md: 6 }}
      borderWidth="1px"
      borderColor={useColorModeValue("gray.200", "gray.700")}
      rounded="xl"
      bg={useColorModeValue("white", "gray.800")}
      shadow="lg"
      align="center"
      textAlign="center"
      spacing={{ base: 3, md: 4 }}
      _hover={{
        transform: "translateY(-4px)",
        shadow: "xl",
        borderColor: "gold.300",
      }}
      transition="all 0.3s ease"
      cursor="pointer"
    >
      <Flex
        w={{ base: 12, md: 16 }}
        h={{ base: 12, md: 16 }}
        align={"center"}
        justify={"center"}
        color={"white"}
        rounded={"full"}
        bg={"gold.500"}
        mb={1}
        _groupHover={{ bg: "gold.600" }}
        transition="all 0.3s ease"
      >
        <Icon
          as={icon}
          w={{ base: 6, md: 8, lg: 10 }}
          h={{ base: 6, md: 8, lg: 10 }}
        />
      </Flex>
      <Text
        fontWeight={600}
        fontSize={{ base: "md", md: "lg" }}
        color="brand.600"
      >
        {title}
      </Text>
      <Text
        color={useColorModeValue("gray.600", "gray.400")}
        fontSize={{ base: "sm", md: "md" }}
        lineHeight={1.6}
      >
        {text}
      </Text>
    </Stack>
  );
};

const TestimonialCard = ({ testimonial }) => (
  <Card
    shadow={{ base: "md", md: "lg" }}
    rounded="xl"
    _hover={{
      transform: "translateY(-4px)",
      shadow: "xl",
    }}
    transition="all 0.3s ease"
    cursor="pointer"
  >
    <CardBody p={{ base: 5, md: 6 }}>
      <VStack spacing={{ base: 3, md: 4 }} align="start">
        <HStack spacing={{ base: 3, md: 4 }}>
          <Avatar
            name={testimonial.name}
            src={testimonial.avatar}
            size={{ base: "md", md: "lg" }}
            border="3px solid"
            borderColor="gold.300"
          />
          <Box>
            <Text
              fontWeight="bold"
              fontSize={{ base: "md", md: "lg" }}
              color="brand.600"
            >
              {testimonial.name}
            </Text>
            <Text fontSize={{ base: "sm", md: "md" }} color="gray.500">
              {testimonial.role}
            </Text>
          </Box>
        </HStack>
        <Text
          fontStyle="italic"
          fontSize={{ base: "md", md: "lg" }}
          color="gray.700"
          lineHeight={1.6}
        >
          "{testimonial.content}"
        </Text>
      </VStack>
    </CardBody>
  </Card>
);

const PricingCard = ({ plan }) => (
  <Card
    shadow={{ base: "lg", md: "xl" }}
    rounded="2xl"
    position="relative"
    overflow="hidden"
    border="2px solid"
    borderColor={plan.popular ? `${plan.colorScheme}.400` : "gray.200"}
    _hover={{
      transform: "translateY(-8px)",
      shadow: "2xl",
      borderColor: `${plan.colorScheme}.500`,
    }}
    transition="all 0.4s ease"
    cursor="pointer"
  >
    {plan.popular && (
      <Box
        position="absolute"
        top="0"
        left="50%"
        transform="translateX(-50%)"
        bg={`${plan.colorScheme}.500`}
        color="white"
        px={4}
        py={1}
        borderRadius="0 0 10px 10px"
        fontSize="sm"
        fontWeight="bold"
        zIndex={1}
      >
        MOST POPULAR
      </Box>
    )}

    <CardBody
      p={{ base: 6, md: 8 }}
      pt={plan.popular ? 12 : { base: 6, md: 8 }}
    >
      <VStack spacing={{ base: 4, md: 6 }} align="stretch">
        <VStack spacing={{ base: 2, md: 3 }} textAlign="center">
          <Flex
            w={16}
            h={16}
            align="center"
            justify="center"
            color="white"
            rounded="full"
            bg={`${plan.colorScheme}.500`}
            mb={2}
            mt={2}
            mx="auto"
            _groupHover={{ bg: `${plan.colorScheme}.600` }}
            transition="all 0.3s ease"
          >
            <Icon as={plan.icon} boxSize={8} />
          </Flex>

          <Heading
            fontSize={{ base: "xl", md: "2xl" }}
            color={`${plan.colorScheme}.600`}
            fontWeight="bold"
          >
            {plan.name}
          </Heading>

          <Text
            fontSize={{ base: "3xl", md: "4xl" }}
            fontWeight="bold"
            color="gray.900"
            lineHeight={1}
          >
            {plan.price}
          </Text>

          <Text
            color="gray.600"
            fontSize={{ base: "sm", md: "md" }}
            textAlign="center"
            lineHeight={1.5}
          >
            {plan.description}
          </Text>
        </VStack>

        <VStack spacing={3} align="stretch">
          {plan.features.map((feature, index) => (
            <HStack key={index} spacing={3}>
              <Icon
                as={CheckIcon}
                color={`${plan.colorScheme}.500`}
                boxSize={5}
                flexShrink={0}
              />
              <Text
                fontSize={{ base: "sm", md: "md" }}
                color="gray.700"
                lineHeight={1.5}
              >
                {feature}
              </Text>
            </HStack>
          ))}
        </VStack>

        <Button
          as={RouterLink}
          to="/register"
          colorScheme={plan.colorScheme}
          size={{ base: "md", md: "lg" }}
          fontSize={{ base: "md", md: "lg" }}
          py={{ base: 6, md: 7 }}
          mt={{ base: 4, md: 6 }}
          variant={plan.popular ? "solid" : "outline"}
          _hover={{
            transform: "translateY(-2px)",
            shadow: "lg",
          }}
          transition="all 0.3s ease"
        >
          Get Started
        </Button>
      </VStack>
    </CardBody>
  </Card>
);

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
      {/* Hero Section - Mobile Optimized */}
      <Container maxW={"7xl"} px={{ base: 4, md: 8 }}>
        <Stack
          align={"center"}
          spacing={{ base: 6, md: 10 }}
          py={{ base: 12, md: 20, lg: 28 }}
          direction={{ base: "column", lg: "row" }}
          minH={{ base: "auto", md: "80vh" }}
        >
          <Stack
            flex={1}
            spacing={{ base: 4, md: 6, lg: 10 }}
            textAlign={{ base: "center", lg: "left" }}
            order={{ base: 2, lg: 1 }}
          >
            <Heading
              lineHeight={1.1}
              fontWeight={600}
              fontSize={{
                base: "2xl",
                sm: "3xl",
                md: "4xl",
                lg: "5xl",
                xl: "6xl",
              }}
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
              <Text
                as={"span"}
                color={"brand.500"}
                fontSize={{
                  base: "xl",
                  sm: "2xl",
                  md: "3xl",
                  lg: "4xl",
                  xl: "5xl",
                }}
              >
                Your Digital Wedding Planner
              </Text>
            </Heading>
            <Text
              color={"gray.600"}
              fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
              maxW={{ base: "full", lg: "90%" }}
              lineHeight={1.6}
            >
              The premier digital-first wedding experience in Zambia. Expert
              bridal styling meets our revolutionary guest portal technology for
              unforgettable celebrations.
            </Text>
            <Stack
              spacing={{ base: 3, sm: 4 }}
              direction={{ base: "column", sm: "row" }}
              pt={{ base: 2, md: 4 }}
              justify={{ base: "center", lg: "flex-start" }}
            >
              <Button
                as={RouterLink}
                to="/register"
                rounded={"full"}
                size={{ base: "md", md: "lg" }}
                px={{ base: 8, md: 10 }}
                py={{ base: 6, md: 7 }}
                fontSize={{ base: "md", md: "lg" }}
                colorScheme={"gold"}
                shadow="lg"
                _hover={{ transform: "translateY(-2px)", shadow: "xl" }}
                transition="all 0.3s ease"
              >
                Start Planning
              </Button>
            </Stack>
          </Stack>
          <Flex
            flex={1}
            justify={"center"}
            align={"center"}
            position={"relative"}
            w={"full"}
            order={{ base: 1, lg: 2 }}
            mb={{ base: 4, lg: 0 }}
          >
            <Card
              shadow={{ base: "lg", md: "2xl" }}
              rounded="2xl"
              w={{ base: "full", sm: "400px", md: "450px" }}
              maxW="90%"
            >
              <CardBody p={{ base: 4, md: 6 }}>
                <VStack spacing={{ base: 3, md: 4 }}>
                  <Heading
                    size={{ base: "sm", md: "md" }}
                    color="brand.600"
                    textAlign="center"
                  >
                    Plan Your Perfect Day
                  </Heading>
                  <Box
                    w="full"
                    p={{ base: 3, md: 4 }}
                    bg="gray.50"
                    rounded="lg"
                    _hover={{ bg: "gray.100" }}
                    transition="all 0.2s ease"
                  >
                    <HStack justify="space-between" mb={1}>
                      <Text
                        fontWeight="bold"
                        fontSize={{ base: "sm", md: "md" }}
                      >
                        Tasks
                      </Text>
                      <Badge
                        colorScheme="green"
                        fontSize={{ base: "xs", md: "sm" }}
                      >
                        3/10 Done
                      </Badge>
                    </HStack>
                    <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                      Book venue, photographer...
                    </Text>
                  </Box>
                  <Box
                    w="full"
                    p={{ base: 3, md: 4 }}
                    bg="gray.50"
                    rounded="lg"
                    _hover={{ bg: "gray.100" }}
                    transition="all 0.2s ease"
                  >
                    <HStack justify="space-between" mb={1}>
                      <Text
                        fontWeight="bold"
                        fontSize={{ base: "sm", md: "md" }}
                      >
                        Budget
                      </Text>
                      <Text
                        color="green.500"
                        fontWeight="bold"
                        fontSize={{ base: "sm", md: "md" }}
                      >
                        K12,500 Left
                      </Text>
                    </HStack>
                    <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                      Venue, Catering, Dress...
                    </Text>
                  </Box>
                  <Box
                    w="full"
                    p={{ base: 3, md: 4 }}
                    bg="gray.50"
                    rounded="lg"
                    _hover={{ bg: "gray.100" }}
                    transition="all 0.2s ease"
                  >
                    <HStack justify="space-between" mb={1}>
                      <Text
                        fontWeight="bold"
                        fontSize={{ base: "sm", md: "md" }}
                      >
                        Guests
                      </Text>
                      <Badge
                        colorScheme="blue"
                        fontSize={{ base: "xs", md: "sm" }}
                      >
                        120 Attending
                      </Badge>
                    </HStack>
                    <Text fontSize={{ base: "xs", md: "sm" }} color="gray.500">
                      80% Responded
                    </Text>
                  </Box>
                </VStack>
              </CardBody>
            </Card>
          </Flex>
        </Stack>
      </Container>

      {/* Features Section - Mobile Optimized */}
      <Box
        bg={useColorModeValue("gray.50", "gray.900")}
        py={{ base: 12, md: 20 }}
      >
        <Container maxW={"6xl"} px={{ base: 4, md: 8 }}>
          <Stack
            spacing={{ base: 3, md: 4 }}
            as={Container}
            maxW={"4xl"}
            textAlign={"center"}
            mb={{ base: 8, md: 12 }}
          >
            <Heading
              fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
              color={"brand.500"}
              fontWeight="bold"
            >
              A Complete Digital Wedding Experience
            </Heading>
            <Text
              color={"gray.600"}
              fontSize={{ base: "lg", md: "xl" }}
              lineHeight={1.6}
              maxW="3xl"
              mx="auto"
            >
              From planning to our interactive guest portal, we revolutionize
              every moment of your celebration.
            </Text>
          </Stack>
          <SimpleGrid
            columns={{ base: 1, sm: 2, lg: 4 }}
            spacing={{ base: 6, md: 8, lg: 10 }}
          >
            {features.map((feature) => (
              <Feature key={feature.title} {...feature} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Pricing Section - Mobile Optimized */}
      <Box py={{ base: 12, md: 20 }}>
        <Container maxW={"7xl"} px={{ base: 4, md: 8 }}>
          <Stack
            spacing={{ base: 3, md: 4 }}
            as={Container}
            maxW={"4xl"}
            textAlign={"center"}
            mb={{ base: 8, md: 12 }}
          >
            <Heading
              fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
              color={"brand.500"}
              fontWeight="bold"
            >
              Choose Your Perfect Wedding Package
            </Heading>
            <Text
              color={"gray.600"}
              fontSize={{ base: "lg", md: "xl" }}
              lineHeight={1.6}
              maxW="3xl"
              mx="auto"
            >
              From essential planning tools to our revolutionary guest portal
              experience, find the perfect package for your dream wedding.
            </Text>
          </Stack>

          <SimpleGrid
            columns={{ base: 1, md: 3 }}
            spacing={{ base: 8, md: 6, lg: 8 }}
            maxW="6xl"
            mx="auto"
          >
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </SimpleGrid>

          <VStack
            spacing={{ base: 4, md: 6 }}
            mt={{ base: 8, md: 12 }}
            textAlign="center"
          >
            <Text
              fontSize={{ base: "md", md: "lg" }}
              color="gray.600"
              maxW="2xl"
              mx="auto"
              lineHeight={1.6}
            >
              All packages include mobile-optimized design, secure data storage,
              and professional customer support from the Kamba Weddings team.
            </Text>
            <HStack spacing={{ base: 2, md: 4 }} color="gray.500" fontSize="sm">
              <Text>✓ No setup fees</Text>
              <Text>✓ Cancel anytime</Text>
            </HStack>
          </VStack>
        </Container>
      </Box>

      {/* Enhanced Portal Hero Section - Mobile Optimized */}
      <Box
        bg="gradient-to-br from-brand.50 via-gold.25 to-elegant.50"
        py={{ base: 12, md: 16, lg: 24 }}
      >
        <Container maxW="7xl" px={{ base: 4, md: 8 }}>
          <VStack spacing={{ base: 8, md: 12, lg: 16 }}>
            <VStack spacing={{ base: 4, md: 6 }} textAlign="center" maxW="5xl">
              <Badge
                colorScheme="gold"
                variant="solid"
                fontSize={{ base: "sm", md: "lg" }}
                px={{ base: 4, md: 6 }}
                py={{ base: 1, md: 2 }}
                rounded="full"
              >
                REVOLUTIONARY FEATURE
              </Badge>
              <Heading
                fontSize={{ base: "2xl", sm: "3xl", md: "4xl", lg: "5xl" }}
                color="brand.600"
                fontWeight="bold"
                lineHeight={1.1}
              >
                Transform Your Wedding with Our Interactive Guest Portal
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl", lg: "2xl" }}
                color="gray.700"
                lineHeight={1.6}
                maxW="4xl"
              >
                The most advanced wedding guest experience platform in Africa.
                Real-time photo sharing, live updates, and instant memory
                creation - all accessible via QR code.
              </Text>
            </VStack>

            <SimpleGrid
              columns={{ base: 1, sm: 2, lg: 4 }}
              spacing={{ base: 6, md: 8 }}
              w="full"
            >
              <VStack
                spacing={{ base: 3, md: 4 }}
                p={{ base: 6, md: 8 }}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
                _hover={{
                  transform: "translateY(-4px)",
                  shadow: "2xl",
                }}
                transition="all 0.3s ease"
                cursor="pointer"
              >
                <Box
                  bg="brand.500"
                  rounded="full"
                  p={{ base: 3, md: 4 }}
                  _hover={{ bg: "brand.600" }}
                  transition="all 0.3s ease"
                >
                  <Icon
                    as={ViewIcon}
                    boxSize={{ base: 6, md: 8 }}
                    color="white"
                  />
                </Box>
                <Heading
                  fontSize={{ base: "md", md: "lg" }}
                  color="brand.600"
                  fontWeight="bold"
                >
                  Instant Photo Sharing
                </Heading>
                <Text
                  color="gray.600"
                  fontSize={{ base: "sm", md: "md" }}
                  lineHeight={1.6}
                >
                  Guests upload photos instantly during your ceremony and
                  reception
                </Text>
                <Badge
                  colorScheme="brand"
                  variant="outline"
                  fontSize={{ base: "xs", md: "sm" }}
                >
                  Live Gallery
                </Badge>
              </VStack>

              <VStack
                spacing={{ base: 3, md: 4 }}
                p={{ base: 6, md: 8 }}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
                _hover={{
                  transform: "translateY(-4px)",
                  shadow: "2xl",
                }}
                transition="all 0.3s ease"
                cursor="pointer"
              >
                <Box
                  bg="gold.500"
                  rounded="full"
                  p={{ base: 3, md: 4 }}
                  _hover={{ bg: "gold.600" }}
                  transition="all 0.3s ease"
                >
                  <Icon
                    as={TimeIcon}
                    boxSize={{ base: 6, md: 8 }}
                    color="white"
                  />
                </Box>
                <Heading
                  fontSize={{ base: "md", md: "lg" }}
                  color="gold.600"
                  fontWeight="bold"
                >
                  Real-Time Timeline
                </Heading>
                <Text
                  color="gray.600"
                  fontSize={{ base: "sm", md: "md" }}
                  lineHeight={1.6}
                >
                  Live updates keep everyone informed of the celebration
                  schedule
                </Text>
                <Badge
                  colorScheme="gold"
                  variant="outline"
                  fontSize={{ base: "xs", md: "sm" }}
                >
                  Live Updates
                </Badge>
              </VStack>

              <VStack
                spacing={{ base: 3, md: 4 }}
                p={{ base: 6, md: 8 }}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
                _hover={{
                  transform: "translateY(-4px)",
                  shadow: "2xl",
                }}
                transition="all 0.3s ease"
                cursor="pointer"
              >
                <Box
                  bg="elegant.500"
                  rounded="full"
                  p={{ base: 3, md: 4 }}
                  _hover={{ bg: "elegant.600" }}
                  transition="all 0.3s ease"
                >
                  <Icon
                    as={LinkIcon}
                    boxSize={{ base: 6, md: 8 }}
                    color="white"
                  />
                </Box>
                <Heading
                  fontSize={{ base: "md", md: "lg" }}
                  color="elegant.600"
                  fontWeight="bold"
                >
                  QR Code Access
                </Heading>
                <Text
                  color="gray.600"
                  fontSize={{ base: "sm", md: "md" }}
                  lineHeight={1.6}
                >
                  Simple QR code gives instant access - no apps or downloads
                  needed
                </Text>
                <Badge
                  colorScheme="purple"
                  variant="outline"
                  fontSize={{ base: "xs", md: "sm" }}
                >
                  Mobile Optimized
                </Badge>
              </VStack>

              <VStack
                spacing={{ base: 3, md: 4 }}
                p={{ base: 6, md: 8 }}
                bg="white"
                rounded="2xl"
                shadow="xl"
                textAlign="center"
                _hover={{
                  transform: "translateY(-4px)",
                  shadow: "2xl",
                }}
                transition="all 0.3s ease"
                cursor="pointer"
              >
                <Box
                  bg="purple.500"
                  rounded="full"
                  p={{ base: 3, md: 4 }}
                  _hover={{ bg: "purple.600" }}
                  transition="all 0.3s ease"
                >
                  <Icon
                    as={CalendarIcon}
                    boxSize={{ base: 6, md: 8 }}
                    color="white"
                  />
                </Box>
                <Heading
                  fontSize={{ base: "md", md: "lg" }}
                  color="purple.600"
                  fontWeight="bold"
                >
                  Auto-Generated Albums
                </Heading>
                <Text
                  color="gray.600"
                  fontSize={{ base: "sm", md: "md" }}
                  lineHeight={1.6}
                >
                  Beautiful wedding albums created automatically from guest
                  photos
                </Text>
                <Badge
                  colorScheme="purple"
                  variant="outline"
                  fontSize={{ base: "xs", md: "sm" }}
                >
                  AI Powered
                </Badge>
              </VStack>
            </SimpleGrid>

            <Stack
              direction={{ base: "column", sm: "row" }}
              spacing={{ base: 4, md: 6 }}
              align="center"
            >
              <Button
                as={RouterLink}
                to="/register"
                variant="outline"
                colorScheme="brand"
                size={{ base: "lg", md: "xl" }}
                px={{ base: 8, md: 10 }}
                py={{ base: 6, md: 8 }}
                fontSize={{ base: "lg", md: "xl" }}
                border="3px solid"
                _hover={{
                  bg: "blackAlpha.900",
                  color: "white",
                  transform: "translateY(-3px)",
                }}
                transition="all 0.3s ease"
                w={{ base: "full", sm: "auto" }}
              >
                Start Your Wedding Journey
              </Button>
            </Stack>
          </VStack>
        </Container>
      </Box>

      {/* <PortalFeaturesSection /> */}

      {/* <BridalServicesSection /> */}

      {/* Testimonials Section - Mobile Optimized */}
      <Box py={{ base: 12, md: 20 }}>
        <Container maxW={"6xl"} px={{ base: 4, md: 8 }}>
          <Stack
            spacing={{ base: 3, md: 4 }}
            as={Container}
            maxW={"4xl"}
            textAlign={"center"}
            mb={{ base: 8, md: 12 }}
          >
            <Heading
              fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
              color={"brand.500"}
              fontWeight="bold"
            >
              Loved by Couples Across Zambia
            </Heading>
            <Text
              fontSize={{ base: "lg", md: "xl" }}
              color="gray.600"
              maxW="3xl"
              mx="auto"
              lineHeight={1.6}
            >
              Real stories from couples who trusted us with their special day
            </Text>
          </Stack>
          <SimpleGrid
            columns={{ base: 1, md: 2, lg: 3 }}
            spacing={{ base: 6, md: 8, lg: 10 }}
          >
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} testimonial={t} />
            ))}
          </SimpleGrid>
        </Container>
      </Box>

      {/* Final CTA Section - Mobile Optimized */}
      <Box bg={useColorModeValue("brand.700", "brand.900")} color="white">
        <Container
          maxW={"5xl"}
          py={{ base: 12, md: 20 }}
          px={{ base: 4, md: 8 }}
        >
          <Stack
            direction={{ base: "column", lg: "row" }}
            spacing={{ base: 6, md: 8 }}
            align={"center"}
            justify={"space-between"}
            textAlign={{ base: "center", lg: "left" }}
          >
            <VStack
              align={{ base: "center", lg: "start" }}
              spacing={{ base: 3, md: 4 }}
              flex={1}
            >
              <Heading
                fontSize={{ base: "xl", md: "2xl", lg: "3xl" }}
                fontWeight="bold"
                lineHeight={1.2}
              >
                Ready to Plan Your Dream Wedding?
              </Heading>
              <Text
                fontSize={{ base: "lg", md: "xl" }}
                opacity={0.9}
                lineHeight={1.6}
                maxW={{ base: "full", lg: "90%" }}
              >
                Join couples who trust Kamba Weddings for their special day.
                Start planning today and experience the future of wedding
                celebrations.
              </Text>
            </VStack>
            <Stack
              direction={{ base: "column", sm: "row" }}
              spacing={{ base: 3, md: 4 }}
              w={{ base: "full", sm: "auto" }}
              flex={{ base: "none", lg: "0 0 auto" }}
            >
              <Button
                as={RouterLink}
                to="/register"
                colorScheme={"gold"}
                size={{ base: "lg", md: "xl" }}
                px={{ base: 8, md: 12 }}
                py={{ base: 6, md: 8 }}
                fontSize={{ base: "lg", md: "xl" }}
                w={{ base: "full", sm: "auto" }}
                _hover={{
                  transform: "translateY(-2px)",
                  shadow: "2xl",
                  bg: "gold.400",
                }}
                transition="all 0.3s ease"
                shadow="lg"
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
