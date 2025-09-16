import { useState, useEffect } from "react";
import { useWedding } from "../../contexts/WeddingContext";
import {
  getBudgetItems,
  addBudgetItem,
  updateBudgetItem,
  deleteBudgetItem,
} from "../../firebase/firestore";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  HStack,
  Card,
  CardBody,
  CardHeader,
  Button,
  Input,
  NumberInput,
  NumberInputField,
  Select,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Progress,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  IconButton,
  useToast,
  Flex,
  Badge,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useBreakpointValue,
  Stack,
} from "@chakra-ui/react";
import {
  AddIcon,
  EditIcon,
  DeleteIcon,
  DownloadIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";

const budgetCategories = [
  "Venue & Reception",
  "Bridal Attire & Beauty",
  "Photography & Videography",
  "Catering & Bar",
  "Flowers & Decorations",
  "Music & Entertainment",
  "Transportation",
  "Invitations & Stationery",
  "Wedding Rings",
  "Honeymoon",
  "Miscellaneous",
];

const budgetSuggestions = [
  {
    category: "Venue & Reception",
    item: "Wedding Venue Rental",
    budgeted: 12000,
    actual: 0,
    vendor: "",
    notes: "Reception hall and ceremony space",
  },
  {
    category: "Bridal Attire & Beauty",
    item: "Kamba Bridal Package",
    budgeted: 8000,
    actual: 0,
    vendor: "Kamba Weddings",
    notes: "Dress, makeup, hair, nails styling",
  },
  {
    category: "Photography & Videography",
    item: "Wedding Photography",
    budgeted: 5000,
    actual: 0,
    vendor: "",
    notes: "Full day coverage including engagement shoot",
  },
  {
    category: "Catering & Bar",
    item: "Wedding Catering",
    budgeted: 15000,
    actual: 0,
    vendor: "",
    notes: "Dinner service for 100 guests",
  },
];

export default function Budget() {
  const [budgetItems, setBudgetItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newItem, setNewItem] = useState({
    category: "Venue & Reception",
    item: "",
    budgeted: 0,
    actual: 0,
    vendor: "",
    notes: "",
  });
  const [editingItem, setEditingItem] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const { currentWedding, updateCurrentWedding } = useWedding();
  const isDesktop = useBreakpointValue({ base: false, md: true });

  // Load budget items from Firestore
  useEffect(() => {
    if (!currentWedding) return;

    const loadBudgetItems = async () => {
      try {
        setLoading(true);
        const firestoreItems = await getBudgetItems(currentWedding.id);
        setBudgetItems(firestoreItems);
      } catch (error) {
        console.error("Error loading budget items:", error);
        toast({
          title: "Error loading budget",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadBudgetItems();
  }, [currentWedding, toast]);

  const totalBudgeted = budgetItems.reduce(
    (sum, item) => sum + item.budgeted,
    0
  );
  const totalActual = budgetItems.reduce((sum, item) => sum + item.actual, 0);
  const totalBudget = currentWedding?.totalBudget || 50000;
  const remainingBudget = totalBudget - totalActual;
  const budgetUsedPercentage =
    totalBudget > 0 ? Math.round((totalActual / totalBudget) * 100) : 0;

  const existingItemNames = new Set(budgetItems.map((i) => i.item));
  const availableSuggestions = budgetSuggestions.filter(
    (s) => !existingItemNames.has(s.item)
  );

  const updateTotalBudget = async (newBudget) => {
    if (!currentWedding) return;

    try {
      await updateCurrentWedding({ totalBudget: newBudget });
      toast({
        title: "Total budget updated!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error updating total budget:", error);
      toast({
        title: "Error updating budget",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const addItem = async (itemToAdd = null) => {
    const dataToAdd = itemToAdd || newItem;
    if (!dataToAdd.item.trim() || !currentWedding) return;

    try {
      const itemId = await addBudgetItem(currentWedding.id, dataToAdd);
      const newItemWithId = { ...dataToAdd, id: itemId };
      setBudgetItems([...budgetItems, newItemWithId]);

      if (!itemToAdd) {
        setNewItem({
          category: "Venue & Reception",
          item: "",
          budgeted: 0,
          actual: 0,
          vendor: "",
          notes: "",
        });
        onClose();
      }

      toast({
        title: "Budget item added!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error adding budget item:", error);
      toast({
        title: "Error adding item",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const editItem = (item) => {
    setEditingItem(item);
    setNewItem({ ...item });
    onOpen();
  };

  const updateItem = async () => {
    if (!editingItem || !currentWedding) return;

    try {
      await updateBudgetItem(currentWedding.id, editingItem.id, newItem);
      setBudgetItems(
        budgetItems.map((item) =>
          item.id === editingItem.id ? { ...newItem, id: editingItem.id } : item
        )
      );
      setEditingItem(null);
      setNewItem({
        category: "Venue & Reception",
        item: "",
        budgeted: 0,
        actual: 0,
        vendor: "",
        notes: "",
      });
      onClose();

      toast({
        title: "Budget item updated!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error updating budget item:", error);
      toast({
        title: "Error updating item",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const deleteItem = async (itemId) => {
    if (!currentWedding) return;

    try {
      await deleteBudgetItem(currentWedding.id, itemId);
      setBudgetItems(budgetItems.filter((item) => item.id !== itemId));
      toast({
        title: "Budget item deleted",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error deleting budget item:", error);
      toast({
        title: "Error deleting item",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const getCategoryTotal = (category) => {
    return budgetItems
      .filter((item) => item.category === category)
      .reduce((sum, item) => sum + item.budgeted, 0);
  };

  const getCategoryActual = (category) => {
    return budgetItems
      .filter((item) => item.category === category)
      .reduce((sum, item) => sum + item.actual, 0);
  };

  const BudgetItemCard = ({ item }) => (
    <Card variant="outline" size="sm">
      <CardBody>
        <VStack align="stretch" spacing={3}>
          <Flex justify="space-between" align="center">
            <Heading size="sm">{item.item}</Heading>
            <HStack>
              <IconButton
                icon={<EditIcon />}
                size="sm"
                variant="ghost"
                colorScheme="gold"
                onClick={() => editItem(item)}
              />
              <IconButton
                icon={<DeleteIcon />}
                size="sm"
                variant="ghost"
                colorScheme="red"
                onClick={() => deleteItem(item.id)}
              />
            </HStack>
          </Flex>
          <Badge
            colorScheme="elegant"
            variant="subtle"
            fontSize="xs"
            alignSelf="flex-start"
          >
            {item.category}
          </Badge>
          <HStack justify="space-between">
            <Text color="gray.600">Budgeted:</Text>
            <Text fontWeight="600">K{item.budgeted.toLocaleString()}</Text>
          </HStack>
          <HStack justify="space-between">
            <Text color="gray.600">Actual:</Text>
            <Text
              fontWeight="600"
              color={item.actual > item.budgeted ? "red.500" : "inherit"}
            >
              K{item.actual.toLocaleString()}
            </Text>
          </HStack>
          {item.vendor && (
            <Text fontSize="sm" color="gray.500">
              Vendor: {item.vendor}
            </Text>
          )}
          {item.notes && (
            <Text fontSize="xs" color="gray.500">
              Notes: {item.notes}
            </Text>
          )}
        </VStack>
      </CardBody>
    </Card>
  );

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="gold.500" mb={2}>
            Wedding Budget Tracker
          </Heading>
          <Text color="gray.600">
            Track your wedding expenses and stay within budget
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 2, md: 4 }} spacing={6}>
          <Stat>
            <StatLabel>Total Budget</StatLabel>
            <StatNumber color="brand.500">
              K{totalBudget.toLocaleString()}
            </StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Total Budgeted</StatLabel>
            <StatNumber color="gold.500">
              K{totalBudgeted.toLocaleString()}
            </StatNumber>
          </Stat>
          <Stat>
            <StatLabel>Total Spent</StatLabel>
            <StatNumber color="red.500">
              K{totalActual.toLocaleString()}
            </StatNumber>
            <StatHelpText>{budgetUsedPercentage}% of budget</StatHelpText>
          </Stat>
          <Stat>
            <StatLabel>Remaining</StatLabel>
            <StatNumber color={remainingBudget >= 0 ? "green.500" : "red.500"}>
              K{remainingBudget.toLocaleString()}
            </StatNumber>
          </Stat>
        </SimpleGrid>

        <Card>
          <CardHeader>
            <Flex
              justify="space-between"
              align={{ base: "flex-start", sm: "center" }}
              direction={{ base: "column", sm: "row" }}
              gap={2}
            >
              <Box mb={{ base: 2, sm: 0 }}>
                <Heading size="md">Budget Progress</Heading>
                <Text color="gray.600" fontSize="sm">
                  Track your spending
                </Text>
              </Box>
              <HStack wrap="wrap" justify="flex-end">
                <NumberInput
                  value={totalBudget}
                  onChange={(val) => updateTotalBudget(parseInt(val) || 0)}
                  size="sm"
                  maxW="120px"
                  min={0}
                >
                  <NumberInputField placeholder="Total Budget" />
                </NumberInput>
                <Menu>
                  <MenuButton
                    as={Button}
                    rightIcon={<ChevronDownIcon />}
                    leftIcon={<DownloadIcon />}
                    colorScheme="gold"
                    variant="outline"
                    size="sm"
                  >
                    Export
                  </MenuButton>
                  <MenuList>
                    <MenuItem onClick={() => {}}>Export as JSON</MenuItem>
                    <MenuItem onClick={() => {}}>Export as CSV</MenuItem>
                  </MenuList>
                </Menu>
                <Button
                  leftIcon={<AddIcon />}
                  colorScheme="gold"
                  onClick={onOpen}
                  size="sm"
                >
                  Add Item
                </Button>
              </HStack>
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <Progress
              value={budgetUsedPercentage}
              colorScheme={budgetUsedPercentage > 90 ? "red" : "green"}
              size="lg"
              rounded="md"
              mb={2}
            />
            <HStack justify="space-between" fontSize="sm" color="gray.600">
              <Text>K0</Text>
              <Text>{budgetUsedPercentage}% used</Text>
              <Text>K{totalBudget.toLocaleString()}</Text>
            </HStack>
          </CardBody>
        </Card>

        {availableSuggestions.length > 0 && (
          <Card>
            <CardHeader>
              <Heading size="md">Suggested Budget Items</Heading>
            </CardHeader>
            <CardBody>
              <VStack spacing={2} align="stretch">
                {availableSuggestions.map((suggestion, index) => (
                  <HStack
                    key={index}
                    justify="space-between"
                    p={2}
                    bg="gray.50"
                    rounded="md"
                  >
                    <Box>
                      <Text fontWeight="500" fontSize="sm">
                        {suggestion.item}
                      </Text>
                      <Badge size="xs" colorScheme="elegant">
                        {suggestion.category}
                      </Badge>
                    </Box>
                    <Button
                      size="xs"
                      colorScheme="gold"
                      variant="outline"
                      onClick={() => addItem(suggestion)}
                    >
                      Add
                    </Button>
                  </HStack>
                ))}
              </VStack>
            </CardBody>
          </Card>
        )}

        <Card>
          <CardHeader>
            <Heading size="md">Category Breakdown</Heading>
          </CardHeader>
          <CardBody>
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
              {budgetCategories.map((category) => {
                const budgeted = getCategoryTotal(category);
                const actual = getCategoryActual(category);
                if (budgeted === 0 && actual === 0) return null;
                const percentage =
                  budgeted > 0 ? Math.round((actual / budgeted) * 100) : 0;
                return (
                  <Card key={category} variant="outline" size="sm">
                    <CardBody>
                      <VStack align="stretch" spacing={2}>
                        <Heading size="xs" noOfLines={1}>
                          {category}
                        </Heading>
                        <HStack justify="space-between" fontSize="sm">
                          <Text color="gray.600">Budgeted:</Text>
                          <Text fontWeight="600">
                            K{budgeted.toLocaleString()}
                          </Text>
                        </HStack>
                        <HStack justify="space-between" fontSize="sm">
                          <Text color="gray.600">Spent:</Text>
                          <Text
                            fontWeight="600"
                            color={actual > budgeted ? "red.500" : "inherit"}
                          >
                            K{actual.toLocaleString()}
                          </Text>
                        </HStack>
                        <Progress
                          value={percentage}
                          size="sm"
                          colorScheme={percentage > 100 ? "red" : "green"}
                        />
                        <Text fontSize="xs" color="gray.500">
                          {percentage}% of budget
                        </Text>
                      </VStack>
                    </CardBody>
                  </Card>
                );
              })}
            </SimpleGrid>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <Heading size="md">Budget Items</Heading>
          </CardHeader>
          <CardBody>
            {isDesktop ? (
              <TableContainer>
                <Table variant="simple" size="sm">
                  <Thead>
                    <Tr>
                      <Th>Item</Th>
                      <Th>Category</Th>
                      <Th>Budgeted</Th>
                      <Th>Actual</Th>
                      <Th>Vendor</Th>
                      <Th>Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {budgetItems.map((item) => (
                      <Tr key={item.id}>
                        <Td>
                          <VStack align="start" spacing={1}>
                            <Text fontWeight="600">{item.item}</Text>
                            {item.notes && (
                              <Text
                                fontSize="xs"
                                color="gray.500"
                                noOfLines={1}
                              >
                                {item.notes}
                              </Text>
                            )}
                          </VStack>
                        </Td>
                        <Td>
                          <Badge
                            colorScheme="elegant"
                            variant="subtle"
                            fontSize="xs"
                          >
                            {item.category}
                          </Badge>
                        </Td>
                        <Td>K{item.budgeted.toLocaleString()}</Td>
                        <Td>
                          <Text
                            color={
                              item.actual > item.budgeted
                                ? "red.500"
                                : "inherit"
                            }
                          >
                            K{item.actual.toLocaleString()}
                          </Text>
                        </Td>
                        <Td>
                          <Text fontSize="sm" color="gray.600">
                            {item.vendor || "Not set"}
                          </Text>
                        </Td>
                        <Td>
                          <HStack>
                            <IconButton
                              icon={<EditIcon />}
                              size="sm"
                              variant="ghost"
                              colorScheme="gold"
                              onClick={() => editItem(item)}
                            />
                            <IconButton
                              icon={<DeleteIcon />}
                              size="sm"
                              variant="ghost"
                              colorScheme="red"
                              onClick={() => deleteItem(item.id)}
                            />
                          </HStack>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </TableContainer>
            ) : (
              <VStack spacing={4} align="stretch">
                {budgetItems.map((item) => (
                  <BudgetItemCard key={item.id} item={item} />
                ))}
              </VStack>
            )}
          </CardBody>
        </Card>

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
                <Input
                  placeholder="Vendor"
                  value={newItem.vendor}
                  onChange={(e) =>
                    setNewItem({ ...newItem, vendor: e.target.value })
                  }
                />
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
              <Button
                colorScheme="gold"
                onClick={editingItem ? updateItem : () => addItem()}
              >
                {editingItem ? "Update" : "Add"} Item
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}
