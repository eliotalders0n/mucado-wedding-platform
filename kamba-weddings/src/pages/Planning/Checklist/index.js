import { useState, useEffect } from "react";
import { useWedding } from "../../../contexts/WeddingContext";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
} from "../../../firebase/firestore";
import {
  Box,
  Container,
  Heading,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import ChecklistProgress from "./components/ChecklistProgress";
import TaskSuggestions from "./components/TaskSuggestions";
import TaskCategoryAccordion from "./components/TaskCategoryAccordion";
import TaskModal from "./components/TaskModal";
import {
  getTaskCategories,
  getTaskSuggestions,
  priorities,
} from "../../../data/taskSuggestions";
import { getEventTypeLabel } from "../../../data/eventTypes";

const createEmptyTask = (category) => ({
  title: "",
  description: "",
  category,
  priority: "medium",
  dueDate: "",
});

export default function Checklist() {
  const { currentWedding } = useWedding();
  const [tasks, setTasks] = useState([]);
  const eventType = currentWedding?.eventType;
  const taskSuggestions = getTaskSuggestions(eventType);
  const categories = getTaskCategories(eventType);
  const defaultCategory = categories[0];
  const [newTask, setNewTask] = useState(() => createEmptyTask(defaultCategory));
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toast = useToast();

  // Load tasks from Firestore
  useEffect(() => {
    if (!currentWedding) return;

    const loadTasks = async () => {
      try {
        const firestoreTasks = await getTasks(currentWedding.id);
        setTasks(firestoreTasks);
      } catch (error) {
        console.error("Error loading tasks:", error);
        toast({
          title: "Error loading tasks",
          description: error.message,
          status: "error",
          duration: 3000,
          isClosable: true,
        });
      }
    };

    loadTasks();
  }, [currentWedding, toast]);

  // Calculate progress
  const completedTasks = tasks.filter((task) => task.completed).length;
  const progressPercentage =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  // Toggle task completion
  const toggleTask = async (taskId) => {
    if (!currentWedding) return;

    const task = tasks.find((t) => t.id === taskId);
    const newCompleted = !task.completed;

    try {
      await updateTask(currentWedding.id, taskId, { completed: newCompleted });
      setTasks(
        tasks.map((task) =>
          task.id === taskId ? { ...task, completed: newCompleted } : task
        )
      );
      toast({
        title: newCompleted ? "Task completed!" : "Task marked incomplete",
        description: task.title,
        status: newCompleted ? "success" : "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error updating task:", error);
      toast({
        title: "Error updating task",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Add task
  const addTaskToFirestore = async (taskData = null) => {
    const dataToAdd = taskData || newTask;
    if (!dataToAdd.title.trim() || !currentWedding) return;

    try {
      const finalTaskData = { ...dataToAdd, completed: false };
      const taskId = await addTask(currentWedding.id, finalTaskData);
      const newTaskWithId = { ...finalTaskData, id: taskId };
      setTasks([...tasks, newTaskWithId]);

      if (!taskData) {
        handleModalClose();
      }

      toast({
        title: "Task added!",
        description: finalTaskData.title,
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error adding task:", error);
      toast({
        title: "Error adding task",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Add suggested task
  const addSuggestedTask = (suggestion) => {
    addTaskToFirestore({ ...suggestion, dueDate: "" });
  };

  // Edit task
  const editTask = (task) => {
    setEditingTask(task);
    setNewTask({ ...task });
    setIsModalOpen(true);
  };

  // Handle modal open
  const handleModalOpen = () => {
    setNewTask(createEmptyTask(defaultCategory));
    setEditingTask(null);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleModalClose = () => {
    setNewTask(createEmptyTask(defaultCategory));
    setEditingTask(null);
    setIsModalOpen(false);
  };

  // Update task
  const updateTaskInFirestore = async () => {
    if (!editingTask || !currentWedding) return;

    try {
      await updateTask(currentWedding.id, editingTask.id, newTask);
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...newTask, id: editingTask.id } : task
        )
      );
      handleModalClose();
      toast({
        title: "Task updated!",
        status: "success",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error updating task:", error);
      toast({
        title: "Error updating task",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Delete task
  const deleteTaskFromFirestore = async (taskId) => {
    if (!currentWedding) return;

    try {
      await deleteTask(currentWedding.id, taskId);
      setTasks(tasks.filter((task) => task.id !== taskId));
      toast({
        title: "Task deleted",
        status: "info",
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error("Error deleting task:", error);
      toast({
        title: "Error deleting task",
        description: error.message,
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Handle submit
  const handleSubmit = () => {
    if (editingTask) {
      updateTaskInFirestore();
    } else {
      addTaskToFirestore();
    }
  };

  // Get available suggestions
  const existingTaskTitles = new Set(tasks.map((t) => t.title));
  const availableSuggestions = taskSuggestions.filter(
    (s) => !existingTaskTitles.has(s.title)
  );

  // Group tasks by category
  const groupedTasks = categories.reduce((acc, category) => {
    acc[category] = tasks.filter((t) => t.category === category);
    return acc;
  }, {});

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>
            Event Planning Checklist
          </Heading>
          <Text color="gray.600">
            Stay organized with a focused checklist for this{" "}
            {getEventTypeLabel(eventType).toLowerCase()}
          </Text>
        </Box>

        <ChecklistProgress
          completedTasks={completedTasks}
          totalTasks={tasks.length}
          progressPercentage={progressPercentage}
          onAddTask={handleModalOpen}
        />

        <TaskCategoryAccordion
          categories={categories}
          groupedTasks={groupedTasks}
          onToggleTask={toggleTask}
          onEditTask={editTask}
          onDeleteTask={deleteTaskFromFirestore}
        />

        <TaskSuggestions
          availableSuggestions={availableSuggestions}
          onAddSuggestion={addSuggestedTask}
          categories={categories}
          eventTypeLabel={getEventTypeLabel(eventType)}
        />

        <TaskModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          editingTask={editingTask}
          newTask={newTask}
          setNewTask={setNewTask}
          categories={categories}
          priorities={priorities}
          onSubmit={handleSubmit}
        />
      </VStack>
    </Container>
  );
}
