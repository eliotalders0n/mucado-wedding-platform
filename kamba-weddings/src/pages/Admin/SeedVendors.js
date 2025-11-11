import { useState, useRef } from "react";
import {
  Box,
  Button,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Progress,
  Code,
  Input,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Divider,
  useToast,
} from "@chakra-ui/react";
import { AttachmentIcon, CheckCircleIcon, DownloadIcon } from "@chakra-ui/icons";
import { parseCSV, seedVendorsFromData } from "../../utils/seedVendors";

const SeedVendors = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [parsedData, setParsedData] = useState(null);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);
  const toast = useToast();

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setError(null);
    setParsedData(null);
    setResult(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const csvText = e.target.result;
      const parseResult = parseCSV(csvText);

      if (parseResult.success) {
        setParsedData(parseResult);
        toast({
          title: "CSV Parsed Successfully",
          description: `Found ${parseResult.count} vendors ready to import`,
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        setError(parseResult.error);
        toast({
          title: "CSV Parse Error",
          description: parseResult.error,
          status: "error",
          duration: 5000,
          isClosable: true,
        });
      }
    };

    reader.onerror = () => {
      setError("Failed to read file");
      toast({
        title: "File Read Error",
        description: "Could not read the uploaded file",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    };

    reader.readAsText(file);
  };

  const handleSeed = async () => {
    if (!parsedData || !parsedData.vendors) {
      toast({
        title: "No Data",
        description: "Please upload a CSV file first",
        status: "warning",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const seedResult = await seedVendorsFromData(parsedData.vendors);
      setResult(seedResult);

      if (seedResult.success) {
        toast({
          title: "Vendors Seeded Successfully",
          description: `Added ${seedResult.successCount} of ${seedResult.total} vendors`,
          status: "success",
          duration: 5000,
          isClosable: true,
        });
      }
    } catch (err) {
      setError(err.message);
      toast({
        title: "Seeding Failed",
        description: err.message,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setParsedData(null);
    setFileName("");
    setResult(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Container maxW="6xl" py={8}>
      <VStack spacing={6} align="stretch">
        {/* Header */}
        <Box>
          <Heading size="lg" mb={2}>
            Import Vendors from CSV
          </Heading>
          <Text color="gray.600">
            Upload a CSV file to bulk import wedding vendors into your Firestore
            database
          </Text>
        </Box>

        {/* CSV Format Instructions */}
        <Alert status="info" borderRadius="md">
          <AlertIcon />
          <Box flex="1">
            <AlertTitle>CSV Format Required</AlertTitle>
            <AlertDescription display="block" mt={2}>
              Your CSV file should have the following columns:
              <Code display="block" mt={2} p={2} fontSize="sm">
                businessName,category,services,address,phone,email,website,description,status
              </Code>
              <Text mt={2} fontSize="sm">
                • <strong>businessName</strong> - Required: Vendor business name
              </Text>
              <Text fontSize="sm">
                • <strong>category</strong> - Required: Venue & Reception, Bridal
                Attire & Beauty, Photography & Videography, Catering & Bar,
                Flowers & Decorations, Music & Entertainment, Transportation,
                Invitations & Stationery, Wedding Rings, Honeymoon,
                Miscellaneous
              </Text>
              <Text fontSize="sm">
                • <strong>services</strong> - Optional: Pipe-separated (Service1 |
                Service2)
              </Text>
              <Text fontSize="sm">
                • <strong>phone</strong> - Optional: Contact phone number
              </Text>
              <Text fontSize="sm">
                • <strong>email</strong> - Optional: Contact email address
              </Text>
              <Text fontSize="sm">
                • <strong>status</strong> - Optional: Defaults to "active" if not specified
              </Text>
              <Button
                as="a"
                href="/vendor-template.csv"
                download="vendor-template.csv"
                size="sm"
                leftIcon={<DownloadIcon />}
                colorScheme="blue"
                variant="outline"
                mt={3}
              >
                Download CSV Template
              </Button>
            </AlertDescription>
          </Box>
        </Alert>

        {/* File Upload */}
        <Box
          bg="gray.50"
          p={6}
          borderRadius="md"
          borderWidth={2}
          borderStyle="dashed"
          borderColor="gray.300"
          textAlign="center"
        >
          <VStack spacing={4}>
            <AttachmentIcon boxSize={12} color="gray.400" />
            <Input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              display="none"
              id="csv-upload"
            />
            <label htmlFor="csv-upload">
              <Button as="span" colorScheme="blue" leftIcon={<AttachmentIcon />}>
                Choose CSV File
              </Button>
            </label>
            {fileName && (
              <Text fontSize="sm" color="gray.600">
                Selected: <strong>{fileName}</strong>
              </Text>
            )}
          </VStack>
        </Box>

        {/* Parsed Data Preview */}
        {parsedData && (
          <>
            <Divider />
            <Box>
              <Heading size="md" mb={4}>
                Preview: {parsedData.count} Vendors Found
              </Heading>
              <Box
                overflowX="auto"
                bg="white"
                borderWidth={1}
                borderRadius="md"
                maxH="400px"
                overflowY="auto"
              >
                <Table size="sm" variant="simple">
                  <Thead bg="gray.50" position="sticky" top={0} zIndex={1}>
                    <Tr>
                      <Th>Business Name</Th>
                      <Th>Category</Th>
                      <Th>Phone</Th>
                      <Th>Email</Th>
                      <Th>Address</Th>
                      <Th>Status</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {parsedData.vendors.slice(0, 10).map((vendor, index) => (
                      <Tr key={index}>
                        <Td fontWeight="medium">{vendor.businessName}</Td>
                        <Td>
                          <Badge colorScheme="purple" fontSize="xs">
                            {vendor.category}
                          </Badge>
                        </Td>
                        <Td fontSize="xs">{vendor.phone || "-"}</Td>
                        <Td fontSize="xs">{vendor.email || "-"}</Td>
                        <Td fontSize="xs">{vendor.address || "-"}</Td>
                        <Td>
                          <Badge
                            colorScheme={
                              vendor.status === "active" ? "green" : "gray"
                            }
                            fontSize="xs"
                          >
                            {vendor.status}
                          </Badge>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </Box>
              {parsedData.count > 10 && (
                <Text fontSize="sm" color="gray.600" mt={2}>
                  Showing first 10 of {parsedData.count} vendors
                </Text>
              )}
            </Box>

            <HStack spacing={3}>
              <Button
                colorScheme="green"
                size="lg"
                onClick={handleSeed}
                isLoading={loading}
                loadingText="Importing vendors..."
                flex={1}
              >
                Import {parsedData.count} Vendors to Firestore
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleReset}
                isDisabled={loading}
              >
                Clear
              </Button>
            </HStack>
          </>
        )}

        {/* Loading Progress */}
        {loading && (
          <Box>
            <Text mb={2} fontWeight="medium">
              Importing vendors to database...
            </Text>
            <Progress size="lg" isIndeterminate colorScheme="green" />
          </Box>
        )}

        {/* Success Result */}
        {result && result.success && (
          <Alert status="success" borderRadius="md">
            <AlertIcon />
            <Box flex="1">
              <AlertTitle>Import Completed!</AlertTitle>
              <AlertDescription display="block" mt={2}>
                <VStack align="start" spacing={2}>
                  <HStack>
                    <CheckCircleIcon color="green.500" />
                    <Text>
                      Successfully added: <strong>{result.successCount}</strong>{" "}
                      vendors
                    </Text>
                  </HStack>
                  {result.errorCount > 0 && (
                    <Text color="orange.600">
                      ⚠ Failed: <strong>{result.errorCount}</strong> vendors
                    </Text>
                  )}
                  <Text>
                    Total processed: <strong>{result.total}</strong> vendors
                  </Text>
                  {result.errors && (
                    <Box mt={2}>
                      <Text fontWeight="medium" mb={1}>
                        Errors:
                      </Text>
                      <Code
                        display="block"
                        whiteSpace="pre-wrap"
                        p={2}
                        fontSize="xs"
                      >
                        {result.errors.join("\n")}
                      </Code>
                    </Box>
                  )}
                </VStack>
              </AlertDescription>
            </Box>
          </Alert>
        )}

        {/* Error Alert */}
        {error && (
          <Alert status="error" borderRadius="md">
            <AlertIcon />
            <Box flex="1">
              <AlertTitle>Import Failed</AlertTitle>
              <AlertDescription>
                <Code colorScheme="red" mt={2} display="block" p={2}>
                  {error}
                </Code>
              </AlertDescription>
            </Box>
          </Alert>
        )}

        {/* Next Steps */}
        <Alert status="info" borderRadius="md">
          <AlertIcon />
          <Box flex="1">
            <AlertTitle>After Import</AlertTitle>
            <AlertDescription>
              Once vendors are imported, you can:
              <Box as="ul" ml={4} mt={2}>
                <li>View and manage them in Vendor Management</li>
                <li>Edit vendor details (contact info, pricing, etc.)</li>
                <li>Approve or suspend vendors</li>
                <li>Assign vendors to wedding projects</li>
              </Box>
            </AlertDescription>
          </Box>
        </Alert>
      </VStack>
    </Container>
  );
};

export default SeedVendors;
