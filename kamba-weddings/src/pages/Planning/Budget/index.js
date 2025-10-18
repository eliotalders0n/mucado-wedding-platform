import { useState, useEffect } from "react";
import { useWedding } from "../../../contexts/WeddingContext";
import {
  getBudgetItems,
  addBudgetItem,
  updateBudgetItem,
  deleteBudgetItem,
  getVendors,
} from "../../../firebase/firestore";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import BudgetStats from "./components/BudgetStats";
import BudgetProgress from "./components/BudgetProgress";
import BudgetSuggestions from "./components/BudgetSuggestions";
import CategoryBreakdown from "./components/CategoryBreakdown";
import BudgetItemsTable from "./components/BudgetItemsTable";
import BudgetItemModal from "./components/BudgetItemModal";
import { budgetCategories, budgetSuggestions } from "./constants";

export default function Budget() {
  const [budgetItems, setBudgetItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vendors, setVendors] = useState([]);
  const [allServices, setAllServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [filteredVendors, setFilteredVendors] = useState([]);
  const [newItem, setNewItem] = useState({
    category: "Venue & Reception",
    item: "",
    budgeted: 0,
    actual: 0,
    service: "",
    vendor: "",
    vendorId: "",
    notes: "",
  });
  const [editingItem, setEditingItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();
  const { currentWedding, updateCurrentWedding } = useWedding();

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

  // Load vendors and extract services
  useEffect(() => {
    const loadVendors = async () => {
      try {
        const vendorsList = await getVendors();
        setVendors(vendorsList);

        // Extract all unique services from all vendors
        const servicesSet = new Set();
        vendorsList.forEach((vendor) => {
          if (vendor.services && Array.isArray(vendor.services)) {
            vendor.services.forEach((service) => servicesSet.add(service));
          }
        });
        const sortedServices = Array.from(servicesSet).sort();
        setAllServices(sortedServices);
      } catch (error) {
        console.error("Error loading vendors:", error);
        toast({
          title: "Error loading vendors",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    };

    loadVendors();
  }, [toast]);

  // Filter vendors based on selected service
  useEffect(() => {
    if (selectedService) {
      const filtered = vendors.filter(
        (vendor) => vendor.services && vendor.services.includes(selectedService)
      );
      setFilteredVendors(filtered);
    } else {
      setFilteredVendors(vendors);
    }
  }, [selectedService, vendors]);

  // Calculate totals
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
        handleModalClose();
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
    setSelectedService(item.service || "");
    setIsModalOpen(true);
  };

  const handleModalOpen = () => {
    setNewItem({
      category: "Venue & Reception",
      item: "",
      budgeted: 0,
      actual: 0,
      service: "",
      vendor: "",
      vendorId: "",
      notes: "",
    });
    setSelectedService("");
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setNewItem({
      category: "Venue & Reception",
      item: "",
      budgeted: 0,
      actual: 0,
      service: "",
      vendor: "",
      vendorId: "",
      notes: "",
    });
    setSelectedService("");
    setEditingItem(null);
    setIsModalOpen(false);
  };

  const handleServiceChange = (service) => {
    setSelectedService(service);
    setNewItem({
      ...newItem,
      service: service,
      vendor: "",
      vendorId: "",
    });
  };

  const handleVendorChange = (vendorId) => {
    const selectedVendor = filteredVendors.find((v) => v.id === vendorId);
    setNewItem({
      ...newItem,
      vendorId: vendorId,
      vendor: selectedVendor ? selectedVendor.businessName : "",
    });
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
      handleModalClose();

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

  const handleSubmit = () => {
    if (editingItem) {
      updateItem();
    } else {
      addItem();
    }
  };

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

        <BudgetStats
          totalBudget={totalBudget}
          totalBudgeted={totalBudgeted}
          totalActual={totalActual}
          remainingBudget={remainingBudget}
          budgetUsedPercentage={budgetUsedPercentage}
        />

        <BudgetProgress
          totalBudget={totalBudget}
          budgetUsedPercentage={budgetUsedPercentage}
          onUpdateTotalBudget={updateTotalBudget}
          onAddItem={handleModalOpen}
        />

        <CategoryBreakdown
          budgetCategories={budgetCategories}
          getCategoryTotal={getCategoryTotal}
          getCategoryActual={getCategoryActual}
        />

        <BudgetItemsTable
          budgetItems={budgetItems}
          onEdit={editItem}
          onDelete={deleteItem}
        />

        <BudgetSuggestions
          availableSuggestions={availableSuggestions}
          onAddSuggestion={addItem}
        />

        <BudgetItemModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          editingItem={editingItem}
          newItem={newItem}
          setNewItem={setNewItem}
          budgetCategories={budgetCategories}
          allServices={allServices}
          selectedService={selectedService}
          handleServiceChange={handleServiceChange}
          filteredVendors={filteredVendors}
          handleVendorChange={handleVendorChange}
          onSubmit={handleSubmit}
        />
      </VStack>
    </Container>
  );
}
