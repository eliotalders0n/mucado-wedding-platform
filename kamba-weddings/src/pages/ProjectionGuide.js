import React from "react";
import {
  Box,
  Container,
  Heading,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Text,
  Grid,
  GridItem,
  Badge,
  Button,
  Divider,
  List,
  ListItem,
  ListIcon,
  SimpleGrid,
  Alert,
  AlertIcon,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Code,
  Icon,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from "@chakra-ui/react";
import {
  InfoIcon,
  CheckCircleIcon,
  WarningIcon,
  ArrowBackIcon,
  ExternalLinkIcon,
  CalendarIcon,
  TimeIcon,
  SettingsIcon,
} from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

const ProjectionGuide = () => {
  const navigate = useNavigate();

  const handleBackToTool = () => {
    navigate("/projection");
  };

  const features = [
    {
      title: "Revenue Modeling",
      description: "Track base wedding fees, upsells, and total gross revenue",
      icon: "💰",
      details: [
        "Set pricing per wedding ceremony",
        "Model premium upsells and add-ons",
        "Calculate gross revenue projections",
        "Track average revenue per wedding",
      ],
    },
    {
      title: "Growth Analysis",
      description: "Model business growth with monthly expansion rates",
      icon: "📈",
      details: [
        "Configure monthly growth percentages",
        "Apply compound growth over time",
        "Account for market saturation",
        "Track booking progression",
      ],
    },
    {
      title: "Seasonality Modeling",
      description: "Account for wedding season peaks and valleys",
      icon: "🌸",
      details: [
        "Historical peak: September-December (data-driven)",
        "Secondary peak: March-April (Easter period)",
        "Low season: January-February, June-August",
        "COVID-19 impact modeling (2020-2021 disruptions)",
      ],
    },
    {
      title: "Cost Management",
      description: "Track operating expenses and marketing investments",
      icon: "💼",
      details: [
        "Monthly operating costs (rent, salaries, utilities)",
        "Marketing budget allocation",
        "Cost per acquisition tracking",
        "Break-even analysis",
      ],
    },
    {
      title: "Advanced Analytics",
      description: "Professional-grade financial metrics and insights",
      icon: "📊",
      details: [
        "Net profit margin calculations",
        "Return on investment (ROI)",
        "Cumulative cash flow tracking",
        "Break-even month identification",
        "Market volatility impact modeling",
        "Regional pricing variations (SA market)",
      ],
    },
    {
      title: "Scenario Planning",
      description: "Test different business scenarios and marketing campaigns",
      icon: "🎯",
      details: [
        "Marketing boost simulations",
        "Campaign timing optimization",
        "Impact magnitude modeling",
        "Historical data integration (2014-2023 trends)",
        "Economic disruption scenarios",
        "Regional market comparisons",
      ],
    },
  ];

  const metrics = [
    {
      name: "Total Revenue",
      description:
        "Sum of all wedding fees and upsells over the projection period",
      formula: "Σ(Bookings × Price + Upsells)",
      importance: "Primary business performance indicator",
    },
    {
      name: "Net Profit",
      description: "Revenue minus all operating costs and marketing expenses",
      formula: "Total Revenue - Operating Costs - Marketing Costs",
      importance: "Bottom-line profitability measure",
    },
    {
      name: "Profit Margin",
      description:
        "Percentage of revenue retained as profit after all expenses",
      formula: "(Net Profit ÷ Total Revenue) × 100",
      importance: "Efficiency and sustainability indicator",
    },
    {
      name: "Break-Even Point",
      description: "Month when cumulative profit becomes positive",
      formula: "First month where Cumulative Net > 0",
      importance: "Cash flow and viability milestone",
    },
    {
      name: "ROI",
      description: "Return on marketing investment over the projection period",
      formula: "((Net Profit - Marketing Costs) ÷ Marketing Costs) × 100",
      importance: "Marketing effectiveness measure",
    },
    {
      name: "Cost Per Acquisition",
      description: "Marketing cost divided by new bookings acquired",
      formula: "Monthly Marketing Cost ÷ Monthly Bookings",
      importance: "Customer acquisition efficiency",
    },
  ];

  const useCases = [
    {
      scenario: "New Business Launch",
      description: "Planning the first year of a wedding planning business",
      settings: {
        "Starting Bookings": "2-3 per month",
        "Growth Rate": "15-25% monthly",
        "Marketing Budget": "ZMW 1,000-2,000",
        "Operating Costs": "ZMW 800-1,500",
      },
      insights:
        "Focus on aggressive growth and customer acquisition in early months",
    },
    {
      scenario: "Established Business Growth",
      description: "Scaling an existing wedding planning operation",
      settings: {
        "Starting Bookings": "8-12 per month",
        "Growth Rate": "5-10% monthly",
        "Marketing Budget": "ZMW 500-1,000",
        "Operating Costs": "ZMW 2,000-3,000",
      },
      insights: "Optimize profit margins while maintaining steady growth",
    },
    {
      scenario: "Seasonal Campaign Planning",
      description: "Planning marketing campaigns around peak wedding seasons",
      settings: {
        Seasonality: "20-30% impact",
        "Marketing Boost": "Month 4 (April) or Month 10 (October)",
        "Boost Magnitude": "50-100%",
      },
      insights:
        "Time marketing investments to coincide with natural demand peaks",
    },
    {
      scenario: "Premium Service Launch",
      description: "Introducing high-value wedding packages and services",
      settings: {
        "Price per Wedding": "ZMW 15,000-25,000 (SA market rates)",
        "Upsell Revenue": "ZMW 5,000-8,000",
        "Growth Rate": "3-8% monthly (consider historical decline)",
      },
      insights:
        "Premium positioning can offset market decline trends shown in historical data",
    },
  ];

  return (
    <Box minH="100vh" bg="gray.50" p={6}>
      <Container maxW="7xl">
        {/* Header */}
        <HStack mb={6} align="center">
          <Button
            leftIcon={<ArrowBackIcon />}
            variant="ghost"
            onClick={handleBackToTool}
            size="sm"
          >
            Back to Tool
          </Button>
          <Divider orientation="vertical" h="6" />
          <Heading size="lg">Projection Tool Guide</Heading>
          <Badge bg="#eef2ff" color="#3730a3" px={3} py={1} borderRadius="md">
            Complete Documentation
          </Badge>
        </HStack>

        {/* Overview Alert */}
        <Alert status="info" mb={6} borderRadius="lg">
          <AlertIcon />
          <Box>
            <Text fontWeight="600">Professional Business Modeling Tool</Text>
            <Text fontSize="sm">
              This projection tool provides sophisticated financial modeling
              capabilities for Kamba Wedding Planner. Use it to forecast
              revenue, analyze profitability, and make data-driven business
              decisions.
            </Text>
          </Box>
        </Alert>

        <VStack spacing={8} align="stretch">
              {/* Features Overview */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={SettingsIcon} color="blue.500" />
                    <Heading size="md">Core Features</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                    {features.map((feature, index) => (
                      <Card key={index} size="sm" variant="outline">
                        <CardBody>
                          <HStack mb={2}>
                            <Text fontSize="xl">{feature.icon}</Text>
                            <Heading size="sm">{feature.title}</Heading>
                          </HStack>
                          <Text fontSize="sm" color="gray.600" mb={3}>
                            {feature.description}
                          </Text>
                          <List spacing={1}>
                            {feature.details.map((detail, idx) => (
                              <ListItem key={idx} fontSize="xs">
                                <ListIcon
                                  as={CheckCircleIcon}
                                  color="green.500"
                                />
                                {detail}
                              </ListItem>
                            ))}
                          </List>
                        </CardBody>
                      </Card>
                    ))}
                  </SimpleGrid>
                </CardBody>
              </Card>

              {/* Historical Data Insights */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={CalendarIcon} color="orange.500" />
                    <Heading size="md">Historical Market Insights (2014-2023)</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <SimpleGrid columns={{ base: 1, md: 3 }} spacing={6}>
                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Market Trend</StatLabel>
                      <StatNumber fontSize="xl" color="red.600">
                        -35% Decline
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        From 150K to 105K annual marriages
                      </StatHelpText>
                    </Stat>

                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Peak Wedding Season</StatLabel>
                      <StatNumber fontSize="xl" color="green.600">
                        Sep-Dec
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        Secondary peak: Mar-Apr (Easter)
                      </StatHelpText>
                    </Stat>

                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">COVID Impact</StatLabel>
                      <StatNumber fontSize="xl" color="purple.600">
                        -31% in 2020
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        Partial recovery by 2022-2023
                      </StatHelpText>
                    </Stat>
                  </SimpleGrid>
                </CardBody>
              </Card>

              {/* Tool Capabilities */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={InfoIcon} color="blue.500" />
                    <Heading size="md">Enhanced Tool Capabilities</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <SimpleGrid columns={{ base: 1, md: 4 }} spacing={6}>
                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Projection Horizon</StatLabel>
                      <StatNumber fontSize="xl" color="blue.600">
                        Up to 5 Years
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        60 months maximum modeling period
                      </StatHelpText>
                    </Stat>

                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Chart Types</StatLabel>
                      <StatNumber fontSize="xl" color="green.600">
                        2 Views
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        Revenue/Bookings & Profit Analysis
                      </StatHelpText>
                    </Stat>

                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Regional Markets</StatLabel>
                      <StatNumber fontSize="xl" color="orange.600">
                        3 Options
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        Inland, Coastal, Premium pricing
                      </StatHelpText>
                    </Stat>

                    <Stat textAlign="center">
                      <StatLabel fontSize="sm">Export Format</StatLabel>
                      <StatNumber fontSize="xl" color="purple.600">
                        CSV
                      </StatNumber>
                      <StatHelpText fontSize="sm">
                        Detailed data with summary metrics
                      </StatHelpText>
                    </Stat>
                  </SimpleGrid>
                </CardBody>
              </Card>

              {/* Key Metrics Explanation */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={InfoIcon} color="purple.500" />
                    <Heading size="md">Key Metrics Explained</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <TableContainer>
                    <Table size="sm" variant="striped">
                      <Thead>
                        <Tr>
                          <Th>Metric</Th>
                          <Th>Formula</Th>
                          <Th>Importance</Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {metrics.map((metric, index) => (
                          <Tr key={index}>
                            <Td>
                              <VStack align="start" spacing={1}>
                                <Text fontWeight="600" fontSize="sm">
                                  {metric.name}
                                </Text>
                                <Text fontSize="xs" color="gray.600">
                                  {metric.description}
                                </Text>
                              </VStack>
                            </Td>
                            <Td>
                              <Code fontSize="xs" colorScheme="blue">
                                {metric.formula}
                              </Code>
                            </Td>
                            <Td>
                              <Text fontSize="xs">{metric.importance}</Text>
                            </Td>
                          </Tr>
                        ))}
                      </Tbody>
                    </Table>
                  </TableContainer>
                </CardBody>
              </Card>

              {/* Use Cases & Scenarios */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={CalendarIcon} color="green.500" />
                    <Heading size="md">Common Use Cases</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <Accordion allowToggle>
                    {useCases.map((useCase, index) => (
                      <AccordionItem key={index}>
                        <AccordionButton>
                          <Box flex="1" textAlign="left">
                            <Text fontWeight="600">{useCase.scenario}</Text>
                            <Text fontSize="sm" color="gray.600">
                              {useCase.description}
                            </Text>
                          </Box>
                          <AccordionIcon />
                        </AccordionButton>
                        <AccordionPanel pb={4}>
                          <VStack spacing={4} align="stretch">
                            <Box>
                              <Heading size="xs" mb={2}>
                                Recommended Settings:
                              </Heading>
                              <SimpleGrid columns={2} spacing={3}>
                                {Object.entries(useCase.settings).map(
                                  ([key, value]) => (
                                    <HStack key={key} justify="space-between">
                                      <Text fontSize="sm" fontWeight="500">
                                        {key}:
                                      </Text>
                                      <Text fontSize="sm" color="blue.600">
                                        {value}
                                      </Text>
                                    </HStack>
                                  )
                                )}
                              </SimpleGrid>
                            </Box>
                            <Alert status="success" size="sm">
                              <AlertIcon />
                              <Text fontSize="sm">{useCase.insights}</Text>
                            </Alert>
                          </VStack>
                        </AccordionPanel>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardBody>
              </Card>

              {/* Best Practices */}
              <Card>
                <CardHeader>
                  <HStack>
                    <Icon as={WarningIcon} color="orange.500" />
                    <Heading size="md">Best Practices & Tips</Heading>
                  </HStack>
                </CardHeader>
                <CardBody>
                  <VStack spacing={4} align="stretch">
                    <Box>
                      <Heading size="sm" mb={2} color="green.600">
                        ✅ Do This:
                      </Heading>
                      <List spacing={2}>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Use conservative growth estimates for realistic
                          projections
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Include all operating costs (rent, salaries,
                          utilities, insurance)
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Test multiple scenarios with different growth rates
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Use historical data toggle for realistic seasonality (Sep-Dec peak)
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Consider regional pricing variations for your market
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Factor in market volatility for economic disruptions
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={CheckCircleIcon} color="green.500" />
                          Regular update projections with actual performance
                          data
                        </ListItem>
                      </List>
                    </Box>

                    <Divider />

                    <Box>
                      <Heading size="sm" mb={2} color="red.600">
                        ❌ Avoid This:
                      </Heading>
                      <List spacing={2}>
                        <ListItem fontSize="sm">
                          <ListIcon as={WarningIcon} color="red.500" />
                          Don't assume linear growth without market constraints
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={WarningIcon} color="red.500" />
                          Don't ignore historical declining market trends (-2.8% annually)
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={WarningIcon} color="red.500" />
                          Don't assume traditional seasonality without checking data
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={WarningIcon} color="red.500" />
                          Don't underestimate customer acquisition costs
                        </ListItem>
                        <ListItem fontSize="sm">
                          <ListIcon as={WarningIcon} color="red.500" />
                          Don't plan without buffer for unexpected expenses
                        </ListItem>
                      </List>
                    </Box>
                  </VStack>
                </CardBody>
              </Card>

          {/* Quick Start Guide */}
          <Card>
            <CardHeader>
              <HStack>
                <Icon as={TimeIcon} color="blue.500" />
                <Heading size="md">Quick Start Guide</Heading>
              </HStack>
            </CardHeader>
            <CardBody>
              <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={4}>
                <Box p={4} bg="blue.50" borderRadius="lg" textAlign="center">
                  <Text fontSize="lg" fontWeight="bold" mb={2} color="blue.600">
                    Step 1
                  </Text>
                  <Text fontSize="sm" fontWeight="600" mb={2}>
                    Basic Setup
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    Enter your wedding price, starting bookings, and gross margin
                  </Text>
                </Box>

                <Box p={4} bg="green.50" borderRadius="lg" textAlign="center">
                  <Text fontSize="lg" fontWeight="bold" mb={2} color="green.600">
                    Step 2
                  </Text>
                  <Text fontSize="sm" fontWeight="600" mb={2}>
                    Growth Planning
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    Set monthly growth rate and projection timeline
                  </Text>
                </Box>

                <Box p={4} bg="purple.50" borderRadius="lg" textAlign="center">
                  <Text fontSize="lg" fontWeight="bold" mb={2} color="purple.600">
                    Step 3
                  </Text>
                  <Text fontSize="sm" fontWeight="600" mb={2}>
                    Advanced Options
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    Enable historical data, configure market volatility, and regional pricing
                  </Text>
                </Box>

                <Box p={4} bg="orange.50" borderRadius="lg" textAlign="center">
                  <Text fontSize="lg" fontWeight="bold" mb={2} color="orange.600">
                    Step 4
                  </Text>
                  <Text fontSize="sm" fontWeight="600" mb={2}>
                    Analysis
                  </Text>
                  <Text fontSize="xs" color="gray.600">
                    Review charts, metrics, and export detailed reports
                  </Text>
                </Box>
              </SimpleGrid>
            </CardBody>
          </Card>

          {/* Support Information */}
          <Card>
            <CardHeader>
              <Heading size="md">Need Help?</Heading>
            </CardHeader>
            <CardBody>
              <VStack spacing={4}>
                <Button
                  leftIcon={<ExternalLinkIcon />}
                  colorScheme="blue"
                  size="lg"
                  onClick={handleBackToTool}
                >
                  Try the Tool Now
                </Button>

                <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4} w="full">
                  <Box p={4} bg="blue.50" borderRadius="lg">
                    <Text fontSize="sm" fontWeight="600" mb={2} color="blue.600">
                      Industry Standard
                    </Text>
                    <Text fontSize="xs" color="gray.600">
                      Enhanced with 10 years of historical marriage data (2014-2023) and
                      South African market pricing for accurate projections.
                    </Text>
                  </Box>

                  <Box p={4} bg="green.50" borderRadius="lg">
                    <Text fontSize="sm" fontWeight="600" mb={2} color="green.600">
                      Privacy Focused
                    </Text>
                    <Text fontSize="xs" color="gray.600">
                      All calculations are performed in real-time as you adjust
                      parameters. Your data is processed locally and not stored.
                    </Text>
                  </Box>
                </SimpleGrid>
              </VStack>
            </CardBody>
          </Card>
        </VStack>

        {/* Footer */}
        <Box mt={8} pt={6} borderTop="1px" borderColor="gray.200">
          <Text fontSize="sm" color="gray.600" textAlign="center">
            Kamba Weddings Projection Tool • Professional Business Modeling •{" "}
            <Text as="span" color="blue.600">
              Powered by Appfusion Studio
            </Text>
          </Text>
        </Box>
      </Container>
    </Box>
  );
};

export default ProjectionGuide;
