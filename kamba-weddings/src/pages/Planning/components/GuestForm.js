import { useState, useEffect } from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  ModalFooter,
  VStack,
  Stack,
  Input,
  Select,
  FormControl,
  FormLabel,
  Switch,
  Textarea,
  Button,
  Text,
  Box,
} from "@chakra-ui/react";

const rsvpStatuses = ["pending", "attending", "declined"];
const guestTypes = ["adult", "child", "infant"];
const dietaryRestrictions = [
  "none",
  "vegetarian",
  "vegan",
  "gluten-free",
  "halal",
  "kosher",
  "other",
];

export default function GuestForm({
  isOpen,
  onClose,
  guest,
  onSubmit,
  isEditing = false,
}) {
  const getInitialFormData = () => ({
    name: "",
    email: "",
    phone: "",
    rsvpStatus: "pending",
    guestType: "adult",
    plusOne: false,
    plusOneDetails: {
      name: "",
      email: "",
      phone: "",
      dietaryRestrictions: "none",
    },
    dietaryRestrictions: "none",
    invitedDate: new Date().toISOString().split("T")[0],
    rsvpDate: "",
  });

  const [formData, setFormData] = useState(getInitialFormData());

  // Update form data when guest prop changes (for editing)
  useEffect(() => {
    if (isEditing && guest) {
      setFormData({
        ...guest,
        plusOneDetails: guest.plusOneDetails || {
          name: "",
          email: "",
          phone: "",
          dietaryRestrictions: "none",
          notes: "",
        },
      });
    } else if (!isEditing) {
      // Reset form for new guest
      setFormData(getInitialFormData());
    }
  }, [isEditing, guest, isOpen]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setFormData(getInitialFormData());
    }
  }, [isOpen]);

  const handleSubmit = () => {
    if (!formData.name.trim()) return;

    try {
      onSubmit(formData);
      // Reset form after successful submission
      if (!isEditing) {
        setFormData(getInitialFormData());
      }
    } catch (error) {
      // Handle submission error if needed
      console.error("Form submission error:", error);
    }
  };

  const handleClose = () => {
    // Reset form when closing
    setFormData(getInitialFormData());
    onClose();
  };

  const updateFormData = (updates) => {
    setFormData({ ...formData, ...updates });
  };

  const updatePlusOneDetails = (updates) => {
    setFormData({
      ...formData,
      plusOneDetails: {
        ...(formData.plusOneDetails || {}),
        ...updates,
      },
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{isEditing ? "Edit Guest" : "Add New Guest"}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <VStack spacing={4}>
            <Stack direction={{ base: "column", md: "row" }} w="100%">
              <Input
                placeholder="Full name"
                value={formData.name}
                onChange={(e) => updateFormData({ name: e.target.value })}
              />
              <Select
                value={formData.guestType}
                onChange={(e) => updateFormData({ guestType: e.target.value })}
              >
                {guestTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </Stack>

            <Stack direction={{ base: "column", md: "row" }} w="100%">
              <Input
                placeholder="Email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData({ email: e.target.value })}
              />
              <Input
                placeholder="Phone"
                value={formData.phone}
                onChange={(e) => updateFormData({ phone: e.target.value })}
              />
            </Stack>

            <Stack direction={{ base: "column", md: "row" }} w="100%">
              <Select
                value={formData.rsvpStatus}
                onChange={(e) => updateFormData({ rsvpStatus: e.target.value })}
              >
                {rsvpStatuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
              <Select
                value={formData.dietaryRestrictions}
                onChange={(e) =>
                  updateFormData({ dietaryRestrictions: e.target.value })
                }
              >
                {dietaryRestrictions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </Select>
            </Stack>

            <FormControl display="flex" alignItems="center">
              <FormLabel htmlFor="plus-one" mb="0">
                Plus One
              </FormLabel>
              <Switch
                id="plus-one"
                isChecked={formData.plusOne}
                onChange={(e) => updateFormData({ plusOne: e.target.checked })}
              />
            </FormControl>

            {formData.plusOne && (
              <VStack
                spacing={4}
                align="stretch"
                p={4}
                bg="gray.50"
                rounded="md"
                border="1px solid"
                borderColor="gray.200"
              >
                <Text fontWeight="600" color="gray.700" fontSize="sm">
                  Plus One Details
                </Text>

                <Input
                  placeholder="Plus One Name"
                  value={formData.plusOneDetails?.name || ""}
                  onChange={(e) =>
                    updatePlusOneDetails({ name: e.target.value })
                  }
                />

                <Stack direction={{ base: "column", md: "row" }} w="100%">
                  <Input
                    placeholder="Plus One Email"
                    type="email"
                    value={formData.plusOneDetails?.email || ""}
                    onChange={(e) =>
                      updatePlusOneDetails({ email: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Plus One Phone"
                    value={formData.plusOneDetails?.phone || ""}
                    onChange={(e) =>
                      updatePlusOneDetails({ phone: e.target.value })
                    }
                  />
                </Stack>

                {/* <Select
                  value={formData.plusOneDetails?.dietaryRestrictions || "none"}
                  onChange={(e) =>
                    updatePlusOneDetails({ dietaryRestrictions: e.target.value })
                  }
                >
                  {dietaryRestrictions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </Select> */}
                {/* 
                <Textarea
                  placeholder="Plus One Notes"
                  value={formData.plusOneDetails?.notes || ""}
                  onChange={(e) =>
                    updatePlusOneDetails({ notes: e.target.value })
                  }
                /> */}
              </VStack>
            )}
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={handleClose}>
            Cancel
          </Button>
          <Button
            colorScheme="gold"
            onClick={handleSubmit}
            isDisabled={!formData.name.trim()}
          >
            {isEditing ? "Update" : "Add"} Guest
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
