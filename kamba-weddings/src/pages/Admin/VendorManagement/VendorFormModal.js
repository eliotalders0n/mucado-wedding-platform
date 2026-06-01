import { useState, useEffect } from "react";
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
  Grid,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  SimpleGrid,
  Badge,
  Text,
  Box,
  Divider,
  useToast,
} from "@chakra-ui/react";
import { createVendor, updateVendor } from "../../../firebase/adminFirestore";

const VendorFormModal = ({ isOpen, onClose, editingVendor, onSuccess }) => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    category: "",
    description: "",
    services: [],
    website: "",
    address: "",
    pricing: "",
    status: "pending",
    paymentInfo: {
      preferredMethod: "cash",
      bankName: "",
      accountNumber: "",
      accountName: "",
      branchCode: "",
      mobileMoneyNumber: "",
      mobileMoneyProvider: "",
      paymentNotes: "",
    },
  });
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    if (editingVendor) {
      setFormData({
        name: editingVendor.name || "",
        businessName: editingVendor.businessName || "",
        email: editingVendor.email || "",
        phone: editingVendor.phone || "",
        category: editingVendor.category || "",
        description: editingVendor.description || "",
        services: editingVendor.services || [],
        website: editingVendor.website || "",
        address: editingVendor.address || "",
        pricing: editingVendor.pricing || "",
        status: editingVendor.status || "pending",
        paymentInfo: editingVendor.paymentInfo || {
          preferredMethod: "cash",
          bankName: "",
          accountNumber: "",
          accountName: "",
          branchCode: "",
          mobileMoneyNumber: "",
          mobileMoneyProvider: "",
          paymentNotes: "",
        },
      });
    } else {
      setFormData({
        name: "",
        businessName: "",
        email: "",
        phone: "",
        category: "",
        description: "",
        services: [],
        website: "",
        address: "",
        pricing: "",
        status: "pending",
        paymentInfo: {
          preferredMethod: "cash",
          bankName: "",
          accountNumber: "",
          accountName: "",
          branchCode: "",
          mobileMoneyNumber: "",
          mobileMoneyProvider: "",
          paymentNotes: "",
        },
      });
    }
  }, [editingVendor, isOpen]);

  const handleSubmit = async () => {
    setFormLoading(true);
    try {
      if (editingVendor) {
        await updateVendor(editingVendor.id, formData);
        toast({
          title: "Vendor Updated",
          description: "Vendor information has been updated successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      } else {
        await createVendor(formData);
        toast({
          title: "Vendor Created",
          description: "New vendor has been created successfully",
          status: "success",
          duration: 3000,
          isClosable: true,
        });
      }
      onSuccess();
      onClose();
    } catch (error) {
      toast({
        title: "Error",
        description: editingVendor
          ? "Failed to update vendor"
          : "Failed to create vendor",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setFormLoading(false);
    }
  };

  const handleServiceAdd = (service) => {
    if (service.trim() && !formData.services.includes(service.trim())) {
      setFormData({
        ...formData,
        services: [...formData.services, service.trim()],
      });
    }
  };

  const handleServiceRemove = (index) => {
    setFormData({
      ...formData,
      services: formData.services.filter((_, i) => i !== index),
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="2xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          {editingVendor ? "Edit Vendor" : "Add New Vendor"}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl isRequired>
                <FormLabel>Contact Name</FormLabel>
                <Input
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Primary contact name"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Business Name</FormLabel>
                <Input
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData({ ...formData, businessName: e.target.value })
                  }
                  placeholder="Business or company name"
                />
              </FormControl>
            </Grid>

            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl isRequired>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="vendor@example.com"
                />
              </FormControl>
              <FormControl isRequired>
                <FormLabel>Phone</FormLabel>
                <Input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+260 XXX XXX XXX"
                />
              </FormControl>
            </Grid>

            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl isRequired>
                <FormLabel>Category</FormLabel>
                <Select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  placeholder="Select category"
                >
                  <option value="photography">Photography</option>
                  <option value="catering">Catering</option>
                  <option value="decoration">Decoration</option>
                  <option value="music">Music & Entertainment</option>
                  <option value="venue">Venue</option>
                  <option value="bridal">Attire & Styling</option>
                  <option value="makeup">Makeup & Beauty</option>
                  <option value="flowers">Flowers & Floristry</option>
                  <option value="transport">Transportation</option>
                  <option value="other">Other</option>
                </Select>
              </FormControl>
              <FormControl>
                <FormLabel>Status</FormLabel>
                <Select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="active">Active</option>
                  <option value="suspended">Suspended</option>
                  <option value="rejected">Rejected</option>
                </Select>
              </FormControl>
            </Grid>

            <FormControl>
              <FormLabel>Description</FormLabel>
              <Textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Brief description of services offered"
                rows={3}
              />
            </FormControl>

            <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
              <FormControl>
                <FormLabel>Website</FormLabel>
                <Input
                  value={formData.website}
                  onChange={(e) =>
                    setFormData({ ...formData, website: e.target.value })
                  }
                  placeholder="https://vendor-website.com"
                />
              </FormControl>
              <FormControl>
                <FormLabel>Pricing Range</FormLabel>
                <Input
                  value={formData.pricing}
                  onChange={(e) =>
                    setFormData({ ...formData, pricing: e.target.value })
                  }
                  placeholder="e.g., ZMW 5,000 - 15,000"
                />
              </FormControl>
            </Grid>

            <FormControl>
              <FormLabel>Address</FormLabel>
              <Input
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                placeholder="Business address"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Services Offered</FormLabel>
              <HStack mb={2}>
                <Input
                  placeholder="Add a service and press Enter"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleServiceAdd(e.target.value);
                      e.target.value = "";
                    }
                  }}
                />
              </HStack>
              <SimpleGrid columns={2} spacing={2}>
                {formData.services.map((service, index) => (
                  <Badge
                    key={index}
                    variant="solid"
                    colorScheme="blue"
                    display="flex"
                    alignItems="center"
                    justifyContent="space-between"
                    p={2}
                  >
                    <Text>{service}</Text>
                    <Button
                      size="xs"
                      variant="ghost"
                      color="white"
                      onClick={() => handleServiceRemove(index)}
                    >
                      ×
                    </Button>
                  </Badge>
                ))}
              </SimpleGrid>
            </FormControl>

            <Divider my={4} />

            {/* Payment Information Section */}
            <Box w="full">
              <Text fontWeight="bold" fontSize="lg" mb={4}>
                Payment Information
              </Text>

              <VStack spacing={4}>
                <FormControl isRequired>
                  <FormLabel>Preferred Payment Method</FormLabel>
                  <Select
                    value={formData.paymentInfo.preferredMethod}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentInfo: {
                          ...formData.paymentInfo,
                          preferredMethod: e.target.value,
                        },
                      })
                    }
                  >
                    <option value="cash">Cash</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="mobile_money">Mobile Money</option>
                  </Select>
                </FormControl>

                {formData.paymentInfo.preferredMethod === "bank_transfer" && (
                  <>
                    <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                      <FormControl>
                        <FormLabel>Bank Name</FormLabel>
                        <Input
                          value={formData.paymentInfo.bankName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paymentInfo: {
                                ...formData.paymentInfo,
                                bankName: e.target.value,
                              },
                            })
                          }
                          placeholder="e.g., Zanaco, FNB, Stanbic"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel>Branch Code</FormLabel>
                        <Input
                          value={formData.paymentInfo.branchCode}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paymentInfo: {
                                ...formData.paymentInfo,
                                branchCode: e.target.value,
                              },
                            })
                          }
                          placeholder="Branch code"
                        />
                      </FormControl>
                    </Grid>

                    <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                      <FormControl>
                        <FormLabel>Account Name</FormLabel>
                        <Input
                          value={formData.paymentInfo.accountName}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paymentInfo: {
                                ...formData.paymentInfo,
                                accountName: e.target.value,
                              },
                            })
                          }
                          placeholder="Account holder name"
                        />
                      </FormControl>
                      <FormControl>
                        <FormLabel>Account Number</FormLabel>
                        <Input
                          value={formData.paymentInfo.accountNumber}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              paymentInfo: {
                                ...formData.paymentInfo,
                                accountNumber: e.target.value,
                              },
                            })
                          }
                          placeholder="Account number"
                        />
                      </FormControl>
                    </Grid>
                  </>
                )}

                {formData.paymentInfo.preferredMethod === "mobile_money" && (
                  <Grid templateColumns="repeat(2, 1fr)" gap={4} w="full">
                    <FormControl>
                      <FormLabel>Mobile Money Provider</FormLabel>
                      <Select
                        value={formData.paymentInfo.mobileMoneyProvider}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentInfo: {
                              ...formData.paymentInfo,
                              mobileMoneyProvider: e.target.value,
                            },
                          })
                        }
                        placeholder="Select provider"
                      >
                        <option value="mtn">MTN Mobile Money</option>
                        <option value="airtel">Airtel Money</option>
                        <option value="zamtel">Zamtel Kwacha</option>
                      </Select>
                    </FormControl>
                    <FormControl>
                      <FormLabel>Mobile Money Number</FormLabel>
                      <Input
                        value={formData.paymentInfo.mobileMoneyNumber}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paymentInfo: {
                              ...formData.paymentInfo,
                              mobileMoneyNumber: e.target.value,
                            },
                          })
                        }
                        placeholder="+260 XXX XXX XXX"
                      />
                    </FormControl>
                  </Grid>
                )}

                <FormControl>
                  <FormLabel>Payment Notes</FormLabel>
                  <Textarea
                    value={formData.paymentInfo.paymentNotes}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentInfo: {
                          ...formData.paymentInfo,
                          paymentNotes: e.target.value,
                        },
                      })
                    }
                    placeholder="Additional payment instructions or notes"
                    rows={2}
                  />
                </FormControl>
              </VStack>
            </Box>
          </VStack>
        </ModalBody>
        <ModalFooter>
          <HStack spacing={3}>
            <Button
              colorScheme="blue"
              onClick={handleSubmit}
              isLoading={formLoading}
              loadingText={editingVendor ? "Updating..." : "Creating..."}
            >
              {editingVendor ? "Update Vendor" : "Create Vendor"}
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </HStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default VendorFormModal;
