import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  Divider,
  List,
  ListItem,
  ListIcon,
  useColorModeValue,
} from "@chakra-ui/react";
import { CheckCircleIcon } from "@chakra-ui/icons";

export default function Terms() {
  const bgColor = useColorModeValue("white", "gray.800");
  const textColor = useColorModeValue("gray.700", "gray.300");

  return (
    <Box bg={useColorModeValue("gray.50", "gray.900")} minH="100vh" py={{ base: 8, md: 12 }}>
      <Container maxW="4xl" px={{ base: 4, md: 8 }}>
        <Box bg={bgColor} rounded="xl" shadow="lg" p={{ base: 6, md: 10 }}>
          <VStack spacing={{ base: 6, md: 8 }} align="stretch">
            <VStack spacing={4} textAlign="center">
              <Heading
                fontSize={{ base: "2xl", md: "3xl", lg: "4xl" }}
                color="brand.600"
                fontWeight="bold"
              >
                Terms of Service
              </Heading>
              <Text fontSize={{ base: "md", md: "lg" }} color={textColor}>
                Last updated: {new Date().toLocaleDateString()}
              </Text>
            </VStack>

            <Divider />

            <VStack spacing={{ base: 6, md: 8 }} align="stretch">
              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  1. Agreement to Terms
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  By accessing and using Kamba Weddings platform, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  2. Service Description
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  Kamba Weddings provides a comprehensive digital wedding planning platform that includes:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Wedding planning tools and checklists
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Budget tracking and guest management
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Interactive guest portal with photo sharing
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Professional bridal styling services
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    QR code access for wedding events
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  3. User Responsibilities
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  As a user of our platform, you agree to:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Provide accurate and truthful information
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Use the platform only for lawful purposes
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Respect other users' privacy and content
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Not upload offensive or inappropriate content
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Maintain the security of your account credentials
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  4. Content and Intellectual Property
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  You retain ownership of content you upload to our platform. However, by uploading content, you grant Kamba Weddings a non-exclusive license to use, display, and distribute your content within the context of our services.
                </Text>
                <Text color={textColor} lineHeight={1.6}>
                  All platform features, design, and technology are the intellectual property of Kamba Weddings and Appfusion Studio.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  5. Privacy and Data Protection
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  Your privacy is important to us. Our data collection and use practices are outlined in our Privacy Policy. By using our services, you consent to the collection and use of information as described in our Privacy Policy.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  6. Payment and Billing
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  For premium services and bridal styling consultations:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Payments are processed securely through our payment partners
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Refunds are subject to our refund policy
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={CheckCircleIcon} color="gold.500" />
                    Service fees are clearly disclosed before payment
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  7. Limitation of Liability
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  Kamba Weddings shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our platform. Our total liability shall not exceed the amount paid by you for our services.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  8. Service Availability
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  While we strive to maintain high availability, we do not guarantee that our services will be available 100% of the time. We may need to suspend services for maintenance, updates, or technical issues.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  9. Termination
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  Either party may terminate this agreement at any time. Upon termination, your access to the platform will be discontinued, though you may retain access to your exported data as per our data retention policy.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  10. Changes to Terms
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the platform constitutes acceptance of any changes.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  11. Governing Law
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  These terms shall be governed by and construed in accordance with the laws of Zambia. Any disputes shall be resolved in the courts of Zambia.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  12. Contact Information
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  If you have any questions about these Terms of Service, please contact us at:
                </Text>
                <Box mt={4} p={4} bg={useColorModeValue("gray.100", "gray.700")} rounded="lg">
                  <Text color={textColor} fontWeight="bold">Kamba Weddings</Text>
                  <Text color={textColor}>Email: support@kambaweddings.com</Text>
                  <Text color={textColor}>Phone: +260 XXX XXX XXX</Text>
                  <Text color={textColor}>Location: Lusaka, Zambia</Text>
                </Box>
              </Box>
            </VStack>

            <Divider />

            <Text
              textAlign="center"
              fontSize="sm"
              color={useColorModeValue("gray.500", "gray.400")}
            >
              Powered by Appfusion Studio | © {new Date().getFullYear()} Kamba Weddings. All rights reserved.
            </Text>
          </VStack>
        </Box>
      </Container>
    </Box>
  );
}