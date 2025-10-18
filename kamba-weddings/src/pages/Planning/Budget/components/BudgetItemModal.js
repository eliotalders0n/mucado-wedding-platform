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
  Input,
  Select,
  Stack,
  NumberInput,
  NumberInputField,
  Box,
  Text,
} from "@chakra-ui/react";

export default function BudgetItemModal({
  isOpen,
  onClose,
  editingItem,
  newItem,
  setNewItem,
  budgetCategories,
  allServices,
  selectedService,
  handleServiceChange,
  filteredVendors,
  handleVendorChange,
  onSubmit,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          {editingItem ? "Edit Budget Item" : "Add Budget Item"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <Input
              placeholder="Item name"
              value={newItem.item}
              onChange={(e) =>
                setNewItem({ ...newItem, item: e.target.value })
              }
            />
            <Select
              value={newItem.category}
              onChange={(e) =>
                setNewItem({ ...newItem, category: e.target.value })
              }
            >
              {budgetCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>
            <Stack direction={{ base: "column", sm: "row" }} width="100%">
              <NumberInput
                value={newItem.budgeted}
                onChange={(v) =>
                  setNewItem({ ...newItem, budgeted: parseInt(v) || 0 })
                }
              >
                <NumberInputField placeholder="Budgeted" />
              </NumberInput>
              <NumberInput
                value={newItem.actual}
                onChange={(v) =>
                  setNewItem({ ...newItem, actual: parseInt(v) || 0 })
                }
              >
                <NumberInputField placeholder="Actual" />
              </NumberInput>
            </Stack>
            <Box width="100%">
              <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                Service Type
              </Text>
              <Select
                placeholder="Select a service (optional)"
                value={selectedService}
                onChange={(e) => handleServiceChange(e.target.value)}
              >
                {allServices.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </Select>
            </Box>
            <Box width="100%">
              <Text fontSize="sm" fontWeight="600" mb={2} color="gray.700">
                Vendor
              </Text>
              <Select
                placeholder={
                  selectedService
                    ? "Select a vendor (optional)"
                    : "Select a service first"
                }
                value={newItem.vendorId}
                onChange={(e) => handleVendorChange(e.target.value)}
                isDisabled={!selectedService && filteredVendors.length === 0}
              >
                {filteredVendors.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.businessName} - {vendor.pricing}
                  </option>
                ))}
              </Select>
              {newItem.vendorId && (
                <Text fontSize="xs" color="gray.500" mt={1}>
                  {
                    filteredVendors.find((v) => v.id === newItem.vendorId)
                      ?.description
                  }
                </Text>
              )}
            </Box>
            <Input
              placeholder="Notes"
              value={newItem.notes}
              onChange={(e) =>
                setNewItem({ ...newItem, notes: e.target.value })
              }
            />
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
