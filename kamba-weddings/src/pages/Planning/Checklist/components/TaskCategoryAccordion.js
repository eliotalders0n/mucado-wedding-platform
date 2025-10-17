import {
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Box,
  HStack,
  Heading,
  Badge,
  VStack,
} from "@chakra-ui/react";
import TaskCard from "./TaskCard";

export default function TaskCategoryAccordion({
  categories,
  groupedTasks,
  onToggleTask,
  onEditTask,
  onDeleteTask,
}) {
  return (
    <Accordion allowMultiple defaultIndex={[0, 1, 2]}>
      {categories.map((category) => {
        const categoryTasks = groupedTasks[category] || [];
        if (categoryTasks.length === 0) return null;

        const completedInCategory = categoryTasks.filter(
          (t) => t.completed
        ).length;

        return (
          <AccordionItem key={category}>
            <AccordionButton py={4}>
              <Box flex="1" textAlign="left">
                <HStack>
                  <Heading size="sm">{category}</Heading>
                  <Badge colorScheme="elegant" variant="subtle">
                    {completedInCategory}/{categoryTasks.length}
                  </Badge>
                </HStack>
              </Box>
              <AccordionIcon />
            </AccordionButton>
            <AccordionPanel pb={4}>
              <VStack spacing={3} align="stretch">
                {categoryTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={onToggleTask}
                    onEdit={onEditTask}
                    onDelete={onDeleteTask}
                  />
                ))}
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
