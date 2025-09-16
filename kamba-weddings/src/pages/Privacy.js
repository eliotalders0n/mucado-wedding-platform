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
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import { InfoIcon, LockIcon, ViewIcon } from "@chakra-ui/icons";

export default function Privacy() {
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
                Privacy Policy
              </Heading>
              <Text fontSize={{ base: "md", md: "lg" }} color={textColor}>
                Last updated: {new Date().toLocaleDateString()}
              </Text>
            </VStack>

            <Alert status="info" rounded="lg">
              <AlertIcon />
              <Box>
                <AlertTitle>Your Privacy Matters!</AlertTitle>
                <AlertDescription>
                  At Kamba Weddings, we are committed to protecting your personal information and respecting your privacy.
                </AlertDescription>
              </Box>
            </Alert>

            <Divider />

            <VStack spacing={{ base: 6, md: 8 }} align="stretch">
              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  1. Information We Collect
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  We collect information to provide better services to our users. The types of information we collect include:
                </Text>

                <Box mb={4}>
                  <Heading size="md" color="gold.600" mb={3}>
                    Personal Information
                  </Heading>
                  <List spacing={2} pl={4}>
                    <ListItem color={textColor}>
                      <ListIcon as={InfoIcon} color="gold.500" />
                      Name, email address, and phone number
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={InfoIcon} color="gold.500" />
                      Wedding details (date, venue, guest count)
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={InfoIcon} color="gold.500" />
                      Profile pictures and wedding photos
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={InfoIcon} color="gold.500" />
                      Billing and payment information
                    </ListItem>
                  </List>
                </Box>

                <Box mb={4}>
                  <Heading size="md" color="gold.600" mb={3}>
                    Usage Information
                  </Heading>
                  <List spacing={2} pl={4}>
                    <ListItem color={textColor}>
                      <ListIcon as={ViewIcon} color="gold.500" />
                      How you interact with our platform
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={ViewIcon} color="gold.500" />
                      Features you use most frequently
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={ViewIcon} color="gold.500" />
                      Device information and IP address
                    </ListItem>
                    <ListItem color={textColor}>
                      <ListIcon as={ViewIcon} color="gold.500" />
                      Browser type and operating system
                    </ListItem>
                  </List>
                </Box>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  2. How We Use Your Information
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  We use the information we collect for the following purposes:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To provide and improve our wedding planning services
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To enable guest portal functionality and photo sharing
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To process payments for premium services
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To send important updates about your wedding plans
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To provide customer support and respond to inquiries
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    To analyze usage patterns and improve our platform
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  3. Information Sharing
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    With your explicit consent
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    With trusted service providers who help us operate our platform
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    When required by law or to protect our legal rights
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    In connection with a business transfer or merger
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  4. Guest Portal Privacy
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  Our guest portal feature has specific privacy considerations:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Photos uploaded by guests are visible to other wedding guests
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Couples can control guest access through portal settings
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Guest access codes are temporary and wedding-specific
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Couples own all photos uploaded to their wedding portal
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  5. Data Security
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  We implement appropriate security measures to protect your personal information:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    Encrypted data transmission using SSL/TLS
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    Secure cloud storage with Firebase
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    Regular security audits and updates
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    Access controls and user authentication
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={LockIcon} color="gold.500" />
                    Regular data backups and disaster recovery
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  6. Your Rights and Choices
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  You have the following rights regarding your personal information:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Access and review your personal data
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Update or correct inaccurate information
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Delete your account and associated data
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Export your wedding data and photos
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Opt-out of non-essential communications
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  7. Data Retention
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. Wedding data and photos are retained for a minimum of 2 years after your wedding date, or until you request deletion. Account information is retained until you delete your account.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  8. Cookies and Tracking
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  We use cookies and similar technologies to enhance your experience:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Essential cookies for platform functionality
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Analytics cookies to understand usage patterns
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={ViewIcon} color="gold.500" />
                    Preference cookies to remember your settings
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  9. Third-Party Services
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  Our platform integrates with trusted third-party services:
                </Text>
                <List spacing={2} pl={4}>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Firebase for authentication and data storage
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Payment processors for secure transactions
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Email service providers for communications
                  </ListItem>
                  <ListItem color={textColor}>
                    <ListIcon as={InfoIcon} color="gold.500" />
                    Analytics services for platform improvement
                  </ListItem>
                </List>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  10. Children's Privacy
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you become aware that a child has provided us with personal information, please contact us immediately.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  11. International Users
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  While our primary operations are in Zambia, we welcome users from around the world. Your information may be stored and processed in Zambia or other countries where our service providers operate.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  12. Changes to This Policy
                </Heading>
                <Text color={textColor} lineHeight={1.6}>
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our platform and updating the "Last updated" date. Your continued use of our services after any changes constitutes acceptance of the updated policy.
                </Text>
              </Box>

              <Box>
                <Heading size="lg" color="brand.500" mb={4}>
                  13. Contact Us
                </Heading>
                <Text color={textColor} lineHeight={1.6} mb={4}>
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </Text>
                <Box p={4} bg={useColorModeValue("gray.100", "gray.700")} rounded="lg">
                  <Text color={textColor} fontWeight="bold">Kamba Weddings - Privacy Officer</Text>
                  <Text color={textColor}>Email: privacy@kambaweddings.com</Text>
                  <Text color={textColor}>Phone: +260 XXX XXX XXX</Text>
                  <Text color={textColor}>Address: Lusaka, Zambia</Text>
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