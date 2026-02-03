import { useState, useEffect } from "react";
import {
  Container,
  Stack,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  Flex,
  Spinner,
  Badge,
  Button,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Box,
  useToast,
} from "@chakra-ui/react";
import { ChevronDownIcon, EmailIcon } from "@chakra-ui/icons";
import { useAuth } from "../../contexts/AuthContext";
import {
  getInquiriesForPlanner,
  updateInquiryStatus,
} from "../../firebase/plannerDirectoryFirestore";

const STATUS_COLORS = {
  new: "green",
  read: "blue",
  replied: "purple",
  archived: "gray",
};

const STATUS_LABELS = {
  new: "New",
  read: "Read",
  replied: "Replied",
  archived: "Archived",
};

export default function PlannerInquiries() {
  const { currentUser } = useAuth();
  const toast = useToast();
  const [inquiries, setInquiries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchInquiries = async () => {
      if (!currentUser) return;
      setIsLoading(true);
      const data = await getInquiriesForPlanner(currentUser.uid);
      setInquiries(data);
      setIsLoading(false);
    };
    fetchInquiries();
  }, [currentUser]);

  const handleStatusChange = async (inquiryId, newStatus) => {
    const result = await updateInquiryStatus(inquiryId, newStatus);
    if (result.success) {
      setInquiries((prev) =>
        prev.map((inq) =>
          inq.id === inquiryId ? { ...inq, status: newStatus } : inq
        )
      );
      toast({
        title: `Marked as ${STATUS_LABELS[newStatus]}`,
        status: "success",
        duration: 2000,
      });
    } else {
      toast({
        title: "Failed to update status",
        status: "error",
        duration: 3000,
      });
    }
  };

  const filteredInquiries =
    filter === "all"
      ? inquiries
      : inquiries.filter((inq) => inq.status === filter);

  if (isLoading) {
    return (
      <Container maxW="7xl" py={8}>
        <Flex justify="center" align="center" minH="300px">
          <VStack spacing={4}>
            <Spinner size="xl" color="gold.500" thickness="3px" />
            <Text color="gray.600">Loading inquiries...</Text>
          </VStack>
        </Flex>
      </Container>
    );
  }

  return (
    <Container maxW="7xl" py={8}>
      <Stack spacing={6}>
        <HStack justify="space-between" align="center" wrap="wrap" gap={4}>
          <Box>
            <Heading size="lg" color="brand.500">
              Client Inquiries
            </Heading>
            <Text color="gray.600">
              Manage messages from potential clients
            </Text>
          </Box>
          <Menu>
            <MenuButton
              as={Button}
              rightIcon={<ChevronDownIcon />}
              variant="outline"
              size="sm"
            >
              Filter: {filter === "all" ? "All" : STATUS_LABELS[filter]}
            </MenuButton>
            <MenuList>
              <MenuItem onClick={() => setFilter("all")}>All</MenuItem>
              <MenuItem onClick={() => setFilter("new")}>New</MenuItem>
              <MenuItem onClick={() => setFilter("read")}>Read</MenuItem>
              <MenuItem onClick={() => setFilter("replied")}>Replied</MenuItem>
              <MenuItem onClick={() => setFilter("archived")}>Archived</MenuItem>
            </MenuList>
          </Menu>
        </HStack>

        {filteredInquiries.length === 0 ? (
          <Card shadow="md" variant="outline">
            <CardBody textAlign="center" py={12}>
              <EmailIcon boxSize={10} color="gray.300" mb={4} />
              <Heading size="md" color="gray.500" mb={2}>
                No inquiries yet
              </Heading>
              <Text color="gray.400">
                {filter === "all"
                  ? "When potential clients contact you, their messages will appear here."
                  : `No ${STATUS_LABELS[filter].toLowerCase()} inquiries.`}
              </Text>
            </CardBody>
          </Card>
        ) : (
          <VStack spacing={4} align="stretch">
            {filteredInquiries.map((inquiry) => (
              <Card key={inquiry.id} shadow="md" variant="outline">
                <CardBody>
                  <Flex
                    direction={{ base: "column", md: "row" }}
                    justify="space-between"
                    gap={4}
                  >
                    <VStack align="start" spacing={2} flex={1}>
                      <HStack wrap="wrap" gap={2}>
                        <Heading size="sm" color="brand.600">
                          {inquiry.clientName}
                        </Heading>
                        <Badge colorScheme={STATUS_COLORS[inquiry.status]}>
                          {STATUS_LABELS[inquiry.status]}
                        </Badge>
                      </HStack>
                      <Text fontSize="sm" color="gray.500">
                        {inquiry.clientEmail}
                      </Text>
                      <HStack
                        fontSize="sm"
                        color="gray.500"
                        wrap="wrap"
                        gap={2}
                      >
                        {inquiry.weddingDate && (
                          <Text>
                            Wedding:{" "}
                            {new Date(inquiry.weddingDate).toLocaleDateString()}
                          </Text>
                        )}
                        {inquiry.estimatedBudget && (
                          <Text>Budget: {inquiry.estimatedBudget}</Text>
                        )}
                        {inquiry.guestCount && (
                          <Text>Guests: {inquiry.guestCount}</Text>
                        )}
                      </HStack>
                      <Box
                        bg="gray.50"
                        p={3}
                        borderRadius="md"
                        w="full"
                        mt={2}
                      >
                        <Text fontSize="sm" color="gray.700" whiteSpace="pre-wrap">
                          {inquiry.message}
                        </Text>
                      </Box>
                      <Text fontSize="xs" color="gray.400">
                        Received:{" "}
                        {inquiry.createdAt?.toDate?.()?.toLocaleString() ||
                          "Unknown"}
                      </Text>
                    </VStack>

                    <VStack align={{ base: "stretch", md: "flex-end" }} spacing={2}>
                      <Menu>
                        <MenuButton
                          as={Button}
                          rightIcon={<ChevronDownIcon />}
                          size="sm"
                          variant="outline"
                        >
                          Change Status
                        </MenuButton>
                        <MenuList>
                          {Object.entries(STATUS_LABELS).map(([key, label]) => (
                            <MenuItem
                              key={key}
                              onClick={() => handleStatusChange(inquiry.id, key)}
                              isDisabled={inquiry.status === key}
                            >
                              {label}
                            </MenuItem>
                          ))}
                        </MenuList>
                      </Menu>
                      <Button
                        as="a"
                        href={`mailto:${inquiry.clientEmail}?subject=Re: Wedding Inquiry`}
                        size="sm"
                        colorScheme="gold"
                        leftIcon={<EmailIcon />}
                      >
                        Reply via Email
                      </Button>
                    </VStack>
                  </Flex>
                </CardBody>
              </Card>
            ))}
          </VStack>
        )}
      </Stack>
    </Container>
  );
}
