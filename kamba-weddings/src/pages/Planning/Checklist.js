import { useState, useEffect } from 'react';
import { useWedding } from '../../contexts/WeddingContext';
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask
} from '../../firebase/firestore';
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
  Badge,
  Button,
  Checkbox,
  Input,
  Textarea,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useDisclosure,
  Progress,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Select,
  IconButton,
  useToast,
  Flex,
  Spacer,
  Tag,
  Stack,
} from '@chakra-ui/react';
import { AddIcon, EditIcon, DeleteIcon, CalendarIcon } from '@chakra-ui/icons';

const taskSuggestions = [
  {
    title: 'Book Wedding Venue',
    description: 'Research and book the perfect venue for your ceremony and reception',
    category: '12+ Months Before',
    priority: 'high',
  },
  {
    title: 'Hire Wedding Photographer',
    description: 'Find and book a photographer to capture your special day',
    category: '12+ Months Before',
    priority: 'high',
  },
  {
    title: 'Choose Wedding Dress',
    description: 'Schedule appointments with Kamba for bridal styling consultation',
    category: '9-12 Months Before',
    priority: 'high',
  },
  {
    title: 'Send Invitations',
    description: 'Design, print, and send wedding invitations to guests',
    category: '6-8 Weeks Before',
    priority: 'medium',
  },
  {
    title: 'Final Dress Fitting',
    description: 'Complete final dress fitting with Kamba styling team',
    category: '1 Week Before',
    priority: 'high',
  },
  {
    title: 'Book Wedding Caterer',
    description: 'Research and book catering services for your reception',
    category: '6-9 Months Before',
    priority: 'high',
  },
  {
    title: 'Order Wedding Cake',
    description: 'Choose and order your wedding cake',
    category: '2-4 Months Before',
    priority: 'medium',
  },
  {
    title: 'Book Transportation',
    description: 'Arrange transportation for the wedding day',
    category: '2-4 Weeks Before',
    priority: 'low',
  },
];

const categories = [
  '12+ Months Before',
  '9-12 Months Before',
  '6-9 Months Before',
  '4-6 Months Before',
  '2-4 Months Before',
  '6-8 Weeks Before',
  '2-4 Weeks Before',
  '1 Week Before',
  'Day Of Wedding',
  'After Wedding',
];

const priorities = ['low', 'medium', 'high'];

export default function Checklist() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: '12+ Months Before',
    priority: 'medium',
    dueDate: '',
  });
  const [editingTask, setEditingTask] = useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const { currentWedding } = useWedding();

  // Load tasks from Firestore
  useEffect(() => {
    if (!currentWedding) return;

    const loadTasks = async () => {
      try {
        setLoading(true);
        const firestoreTasks = await getTasks(currentWedding.id);
        setTasks(firestoreTasks);
      } catch (error) {
        console.error('Error loading tasks:', error);
        toast({
          title: 'Error loading tasks',
          description: error.message,
          status: 'error',
          duration: 3000,
          isClosable: true,
        });
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, [currentWedding, toast]);

  const completedTasks = tasks.filter(task => task.completed).length;
  const progressPercentage = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const toggleTask = async (taskId) => {
    if (!currentWedding) return;

    const task = tasks.find(t => t.id === taskId);
    const newCompleted = !task.completed;

    try {
      await updateTask(currentWedding.id, taskId, { completed: newCompleted });
      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, completed: newCompleted } : task
      ));
      toast({
        title: newCompleted ? 'Task completed!' : 'Task marked incomplete',
        description: task.title,
        status: newCompleted ? 'success' : 'info',
        duration: 2000,
        isClosable: true,
      });
    } catch (error) {
      console.error('Error updating task:', error);
      toast({
        title: 'Error updating task',
        description: error.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const addTaskToFirestore = async (taskData = null) => {
    const dataToAdd = taskData || newTask;
    if (!dataToAdd.title.trim() || !currentWedding) return;

    try {
      const finalTaskData = { ...dataToAdd, completed: false };
      const taskId = await addTask(currentWedding.id, finalTaskData);
      const newTaskWithId = { ...finalTaskData, id: taskId };
      setTasks([...tasks, newTaskWithId]);

      if (!taskData) {
        setNewTask({ title: '', description: '', category: '12+ Months Before', priority: 'medium', dueDate: '' });
        onClose();
      }

      toast({ title: 'Task added!', description: finalTaskData.title, status: 'success', duration: 2000, isClosable: true });
    } catch (error) {
      console.error('Error adding task:', error);
      toast({ title: 'Error adding task', description: error.message, status: 'error', duration: 3000, isClosable: true });
    }
  };

  const addSuggestedTask = (suggestion) => {
    addTaskToFirestore({ ...suggestion, dueDate: '' });
  };

  const editTask = (task) => {
    setEditingTask(task);
    setNewTask({ ...task });
    onOpen();
  };

  const updateTaskInFirestore = async () => {
    if (!editingTask || !currentWedding) return;

    try {
      await updateTask(currentWedding.id, editingTask.id, newTask);
      setTasks(tasks.map(task => (task.id === editingTask.id ? { ...newTask, id: editingTask.id } : task)));
      setEditingTask(null);
      setNewTask({ title: '', description: '', category: '12+ Months Before', priority: 'medium', dueDate: '' });
      onClose();
      toast({ title: 'Task updated!', status: 'success', duration: 2000, isClosable: true });
    } catch (error) {
      console.error('Error updating task:', error);
      toast({ title: 'Error updating task', description: error.message, status: 'error', duration: 3000, isClosable: true });
    }
  };

  const deleteTaskFromFirestore = async (taskId) => {
    if (!currentWedding) return;

    try {
      await deleteTask(currentWedding.id, taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
      toast({ title: 'Task deleted', status: 'info', duration: 2000, isClosable: true });
    } catch (error) {
      console.error('Error deleting task:', error);
      toast({ title: 'Error deleting task', description: error.message, status: 'error', duration: 3000, isClosable: true });
    }
  };

  const existingTaskTitles = new Set(tasks.map(t => t.title));
  const availableSuggestions = taskSuggestions.filter(s => !existingTaskTitles.has(s.title));
  const groupedTasks = categories.reduce((acc, category) => ({ ...acc, [category]: tasks.filter(t => t.category === category) }), {});
  const getPriorityColor = (priority) => ({ high: 'red', medium: 'gold', low: 'green' }[priority] || 'gray');

  return (
    <Container maxW="7xl" py={8}>
      <VStack spacing={8} align="stretch">
        <Box>
          <Heading size="lg" color="brand.500" mb={2}>Wedding Planning Checklist</Heading>
          <Text color="gray.600">Stay organized with our comprehensive wedding planning checklist</Text>
        </Box>

        <Card>
          <CardHeader>
            <Flex justify="space-between" align={{ base: 'flex-start', sm: 'center' }} direction={{ base: 'column', sm: 'row' }} gap={2}>
              <Box mb={{ base: 2, sm: 0 }}>
                <Heading size="md">Your Progress</Heading>
                <Text color="gray.600">{completedTasks} of {tasks.length} tasks completed</Text>
              </Box>
              <Button leftIcon={<AddIcon />} colorScheme="gold" onClick={onOpen} size="sm">Add Task</Button>
            </Flex>
          </CardHeader>
          <CardBody pt={0}>
            <Progress value={progressPercentage} colorScheme="gold" size="lg" rounded="md" mb={2} />
            <Text fontSize="sm" color="gray.600">{progressPercentage}% complete</Text>
          </CardBody>
        </Card>

        {availableSuggestions.length > 0 && (
          <Card>
            <CardHeader><Heading size="md" color="elegant.600">Suggested Wedding Tasks</Heading></CardHeader>
            <CardBody pt={0}>
              <VStack spacing={2} align="stretch">
                {availableSuggestions.map((suggestion, index) => (
                  <Flex key={index} justify="space-between" p={2} bg="gray.50" rounded="md" direction={{ base: 'column', sm: 'row' }} align={{ base: 'flex-start', sm: 'center' }}>
                    <Box mb={{ base: 2, sm: 0 }}>
                      <Text fontWeight="500" fontSize="sm">{suggestion.title}</Text>
                      <HStack spacing={2}><Badge size="xs" colorScheme="elegant">{suggestion.category}</Badge><Badge size="xs" colorScheme={getPriorityColor(suggestion.priority)}>{suggestion.priority}</Badge></HStack>
                    </Box>
                    <Button size="xs" colorScheme="gold" variant="outline" onClick={() => addSuggestedTask(suggestion)}>Add</Button>
                  </Flex>
                ))}
              </VStack>
            </CardBody>
          </Card>
        )}

        <Accordion allowMultiple defaultIndex={[0, 1, 2]}>
          {categories.map(category => {
            const categoryTasks = groupedTasks[category] || [];
            if (categoryTasks.length === 0) return null;
            const completedInCategory = categoryTasks.filter(t => t.completed).length;
            return (
              <AccordionItem key={category}>
                <AccordionButton py={4}>
                  <Box flex="1" textAlign="left"><HStack><Heading size="sm">{category}</Heading><Badge colorScheme="elegant" variant="subtle">{completedInCategory}/{categoryTasks.length}</Badge></HStack></Box>
                  <AccordionIcon />
                </AccordionButton>
                <AccordionPanel pb={4}>
                  <VStack spacing={3} align="stretch">
                    {categoryTasks.map(task => (
                      <Card key={task.id} variant="outline" size="sm">
                        <CardBody>
                          <Flex align="start">
                            <Checkbox isChecked={task.completed} onChange={() => toggleTask(task.id)} colorScheme="gold" size="lg" mr={3} mt={1} />
                            <Box flex="1">
                              <Flex justify="space-between" align="flex-start" mb={2}>
                                <Heading size="sm" textDecoration={task.completed ? 'line-through' : 'none'} color={task.completed ? 'gray.500' : 'inherit'}>{task.title}</Heading>
                                <Tag size="sm" colorScheme={getPriorityColor(task.priority)} variant="subtle" ml={2}>{task.priority}</Tag>
                              </Flex>
                              <Text fontSize="sm" color="gray.600" mb={2} opacity={task.completed ? 0.6 : 1}>{task.description}</Text>
                              {task.dueDate && <HStack spacing={1} fontSize="xs" color="gray.500"><CalendarIcon /><Text>Due: {new Date(task.dueDate).toLocaleDateString()}</Text></HStack>}
                            </Box>
                            <HStack ml={2}><IconButton icon={<EditIcon />} size="sm" variant="ghost" colorScheme="gold" onClick={() => editTask(task)} /><IconButton icon={<DeleteIcon />} size="sm" variant="ghost" colorScheme="red" onClick={() => deleteTaskFromFirestore(task.id)} /></HStack>
                          </Flex>
                        </CardBody>
                      </Card>
                    ))}
                  </VStack>
                </AccordionPanel>
              </AccordionItem>
            );
          })}
        </Accordion>

        <Modal isOpen={isOpen} onClose={onClose} size="lg">
          <ModalOverlay />
          <ModalContent>
            <ModalHeader>{editingTask ? 'Edit Task' : 'Add New Task'}</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Input placeholder="Task title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
                <Textarea placeholder="Task description" value={newTask.description} onChange={(e) => setNewTask({ ...newTask, description: e.target.value })} />
                <Stack direction={{ base: 'column', sm: 'row' }} width="100%">
                  <Select value={newTask.category} onChange={(e) => setNewTask({ ...newTask, category: e.target.value })}>{categories.map(c => <option key={c} value={c}>{c}</option>)}</Select>
                  <Select value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}>{priorities.map(p => <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>)}</Select>
                </Stack>
                <Input type="date" value={newTask.dueDate} onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })} />
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button variant="ghost" mr={3} onClick={onClose}>Cancel</Button>
              <Button colorScheme="gold" onClick={editingTask ? updateTaskInFirestore : () => addTaskToFirestore()}>{editingTask ? 'Update' : 'Add'} Task</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </VStack>
    </Container>
  );
}
