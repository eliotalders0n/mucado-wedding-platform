import { useState, useMemo, useEffect } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  VStack,
  HStack,
  Input,
  Select,
  Stack,
  NumberInput,
  NumberInputField,
  Box,
  Text,
  List,
  ListItem,
  InputGroup,
  InputLeftElement,
  Icon,
  Badge,
  Divider,
} from "@chakra-ui/react";
import { FiSearch } from "react-icons/fi";

export default function BudgetItemModal({
  isOpen,
  onClose,
  editingItem,
  newItem,
  setNewItem,
  allServices,
  selectedService,
  handleServiceChange,
  filteredVendors,
  handleVendorChange,
  onSubmit,
}) {
  const [serviceSearch, setServiceSearch] = useState("");
  const [showServiceList, setShowServiceList] = useState(false);

  // Populate service search when editing or selectedService changes
  useEffect(() => {
    if (selectedService) {
      setServiceSearch(selectedService);
    } else {
      setServiceSearch("");
    }
  }, [selectedService, isOpen]);

  // Filter services based on search
  const filteredServices = useMemo(() => {
    if (!serviceSearch.trim()) return allServices;
    return allServices.filter((service) =>
      service.toLowerCase().includes(serviceSearch.toLowerCase())
    );
  }, [serviceSearch, allServices]);

  const handleServiceSelect = (service) => {
    handleServiceChange(service);
    setServiceSearch(service);
    setShowServiceList(false);
    // Auto-generate item name from service
    if (service && !newItem.vendorId) {
      setNewItem({ ...newItem, item: service, service: service });
    }
  };

  const handleServiceSearchChange = (e) => {
    setServiceSearch(e.target.value);
    setShowServiceList(true);
    if (!e.target.value) {
      handleServiceChange("");
      // Reset item name if clearing service
      if (!newItem.vendorId) {
        setNewItem({ ...newItem, item: "" });
      }
    }
  };

  const handleLocalVendorChange = (vendorId) => {
    const selectedVendor = filteredVendors.find((v) => v.id === vendorId);
    handleVendorChange(vendorId);

    // Auto-generate item name from vendor name and service
    if (selectedVendor) {
      const itemName = selectedService
        ? `${selectedService} - ${selectedVendor.businessName}`
        : selectedVendor.businessName;
      setNewItem({
        ...newItem,
        vendorId: vendorId,
        vendor: selectedVendor.businessName,
        item: itemName,
        category: selectedVendor.category || "Miscellaneous"
      });
    }
  };
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          {editingItem ? "Edit Budget Item" : "Add Budget Item"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={5}>
            {/* Service Type Search */}
            <Box width="100%" position="relative">
              <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                Service Type
              </Text>
              <InputGroup>
                <InputLeftElement pointerEvents="none">
                  <Icon as={FiSearch} color="gray.400" boxSize={5} />
                </InputLeftElement>
                <Input
                  placeholder="Search for a service..."
                  value={serviceSearch}
                  onChange={handleServiceSearchChange}
                  onFocus={() => setShowServiceList(true)}
                  onBlur={() => setTimeout(() => setShowServiceList(false), 200)}
                  aria-label="Search Service Type"
                />
              </InputGroup>

              {/* Service List Dropdown */}
              {showServiceList && filteredServices.length > 0 && (
                <Box
                  position="absolute"
                  top="100%"
                  left={0}
                  right={0}
                  mt={1}
                  maxH="200px"
                  overflowY="auto"
                  bg="white"
                  border="1px solid"
                  borderColor="gray.200"
                  borderRadius="md"
                  boxShadow="lg"
                  zIndex={10}
                >
                  <List spacing={0}>
                    {filteredServices.map((service, index) => (
                      <ListItem
                        key={service}
                        px={4}
                        py={3}
                        cursor="pointer"
                        _hover={{ bg: "gray.50" }}
                        borderBottom={
                          index < filteredServices.length - 1
                            ? "1px solid"
                            : "none"
                        }
                        borderBottomColor="gray.100"
                        onClick={() => handleServiceSelect(service)}
                      >
                        <Text fontSize="sm">{service}</Text>
                      </ListItem>
                    ))}
                  </List>
                </Box>
              )}

              {/* Selected Service Badge */}
              {selectedService && (
                <Box mt={2}>
                  <Badge
                    colorScheme="gold"
                    fontSize="xs"
                    px={3}
                    py={1}
                    borderRadius="full"
                  >
                    Selected: {selectedService}
                  </Badge>
                </Box>
              )}
            </Box>

            {/* Vendor Selection */}
            <Box width="100%">
              <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                Vendor {!selectedService && <Text as="span" color="gray.400" fontWeight="400">(Select a service first)</Text>}
              </Text>
              <Select
                placeholder={
                  selectedService
                    ? "Select a vendor (optional)"
                    : "Search for a service first"
                }
                value={newItem.vendorId}
                onChange={(e) => handleLocalVendorChange(e.target.value)}
                isDisabled={!selectedService && filteredVendors.length === 0}
              >
                {filteredVendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.businessName} - {vendor.pricing}
                  </option>
                ))}
              </Select>

              {/* Vendor Details Card */}
              {newItem.vendorId && (() => {
                const selectedVendor = filteredVendors.find((v) => v.id === newItem.vendorId);
                if (!selectedVendor) return null;

                return (
                  <Box
                    mt={3}
                    p={4}
                    bg="gray.50"
                    borderRadius="lg"
                    borderWidth="1px"
                    borderColor="gray.200"
                  >
                    <VStack align="stretch" spacing={3}>
                      {/* Header with Name and Rating */}
                      <Box>
                        <HStack justify="space-between" align="start">
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="bold" fontSize="md" color="gray.800">
                              {selectedVendor.businessName}
                            </Text>
                            <Text fontSize="xs" color="gray.500">
                              {selectedVendor.category}
                            </Text>
                          </VStack>
                          {selectedVendor.rating && (
                            <Badge colorScheme="yellow" fontSize="sm" px={2} py={1}>
                              ⭐ {selectedVendor.rating}
                            </Badge>
                          )}
                        </HStack>
                      </Box>

                      {/* Pricing */}
                      {selectedVendor.pricing && (
                        <Box bg="white" p={3} borderRadius="md">
                          <Text fontSize="xs" color="gray.600" mb={1}>
                            Pricing Range
                          </Text>
                          <Text fontWeight="semibold" color="gold.600" fontSize="md">
                            {selectedVendor.pricing}
                          </Text>
                        </Box>
                      )}

                      {/* Description */}
                      {selectedVendor.description && (
                        <Box>
                          <Text fontSize="xs" color="gray.600" mb={1}>
                            About
                          </Text>
                          <Text fontSize="sm" color="gray.700">
                            {selectedVendor.description}
                          </Text>
                        </Box>
                      )}

                      {/* Contact Information */}
                      <Stack direction={{ base: "column", sm: "row" }} spacing={3}>
                        {selectedVendor.phone && (
                          <Box flex={1}>
                            <Text fontSize="xs" color="gray.600" mb={1}>
                              Phone
                            </Text>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700">
                              {selectedVendor.phone}
                            </Text>
                          </Box>
                        )}
                        {selectedVendor.email && (
                          <Box flex={1}>
                            <Text fontSize="xs" color="gray.600" mb={1}>
                              Email
                            </Text>
                            <Text fontSize="sm" fontWeight="medium" color="gray.700" noOfLines={1}>
                              {selectedVendor.email}
                            </Text>
                          </Box>
                        )}
                      </Stack>

                      {/* Performance Stats */}
                      {(selectedVendor.totalBookings || selectedVendor.responseTime) && (
                        <Stack direction="row" spacing={3}>
                          {selectedVendor.totalBookings && (
                            <Box flex={1} bg="blue.50" p={2} borderRadius="md">
                              <Text fontSize="xs" color="gray.600">
                                Bookings
                              </Text>
                              <Text fontWeight="bold" color="blue.600">
                                {selectedVendor.totalBookings}
                              </Text>
                            </Box>
                          )}
                          {selectedVendor.responseTime && (
                            <Box flex={1} bg="green.50" p={2} borderRadius="md">
                              <Text fontSize="xs" color="gray.600">
                                Response Time
                              </Text>
                              <Text fontWeight="bold" color="green.600" fontSize="sm">
                                {selectedVendor.responseTime}
                              </Text>
                            </Box>
                          )}
                        </Stack>
                      )}

                      {/* Services Offered */}
                      {selectedVendor.services && selectedVendor.services.length > 1 && (
                        <Box>
                          <Text fontSize="xs" color="gray.600" mb={2}>
                            Other Services
                          </Text>
                          <HStack spacing={2} flexWrap="wrap">
                            {selectedVendor.services
                              .filter(service => service !== selectedService)
                              .slice(0, 4)
                              .map((service, idx) => (
                                <Badge key={idx} variant="outline" colorScheme="gray" fontSize="xs">
                                  {service}
                                </Badge>
                              ))}
                          </HStack>
                        </Box>
                      )}
                    </VStack>
                  </Box>
                );
              })()}

              {selectedService && filteredVendors.length > 0 && !newItem.vendorId && (
                <Text fontSize="xs" color="blue.500" mt={2}>
                  {filteredVendors.length} vendor{filteredVendors.length !== 1 ? 's' : ''} available
                </Text>
              )}
            </Box>

            <Divider />

            {/* Budget Amounts */}
            <Stack direction={{ base: "column", sm: "row" }} width="100%" spacing={4}>
              <Box width="100%">
                <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                  Budgeted Amount
                </Text>
                <NumberInput
                  value={newItem.budgeted}
                  aria-label="Budgeted Amount"
                  onChange={(v) =>
                    setNewItem({ ...newItem, budgeted: parseInt(v) || 0 })
                  }
                >
                  <NumberInputField placeholder="Enter budgeted amount" />
                </NumberInput>
              </Box>
              <Box width="100%">
                <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                  Actual Amount
                </Text>
                <NumberInput
                  value={newItem.actual}
                  aria-label="Actual Amount"
                  onChange={(v) =>
                    setNewItem({ ...newItem, actual: parseInt(v) || 0 })
                  }
                >
                  <NumberInputField placeholder="Enter actual amount" />
                </NumberInput>
              </Box>
            </Stack>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancel
          </Button>
          <Button colorScheme="gold" onClick={onSubmit}>
            {editingItem ? "Update" : "Add"} Item
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
