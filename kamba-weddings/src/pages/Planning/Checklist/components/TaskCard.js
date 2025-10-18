import {
  Card,
  CardBody,
  Flex,
  Box,
  Heading,
  Text,
  HStack,
  Checkbox,
  IconButton,
  Tag,
} from "@chakra-ui/react";
import { EditIcon, DeleteIcon, CalendarIcon } from "@chakra-ui/icons";
import { getPriorityColor } from "../utils";

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <Card variant="outline" size="sm">
      <CardBody>
        <Flex align="start">
          <Checkbox
            isChecked={task.completed}
            onChange={() => onToggle(task.id)}
            colorScheme="gold"
            size="lg"
            mr={3}
            mt={1}
          />
          <Box flex="1">
            <Flex justify="space-between" align="flex-start" mb={2}>
              <Heading
                size="sm"
                textDecoration={task.completed ? "line-through" : "none"}
                color={task.completed ? "gray.500" : "inherit"}
              >
                {task.title}
              </Heading>
              <Tag
                size="sm"
                colorScheme={getPriorityColor(task.priority)}
                variant="subtle"
                ml={2}
              >
                {task.priority}
              </Tag>
            </Flex>
            <Text
              fontSize="sm"
              color="gray.600"
              mb={2}
              opacity={task.completed ? 0.6 : 1}
            >
              {task.description}
            </Text>
            {task.dueDate && (
              <HStack spacing={1} fontSize="xs" color="gray.500">
                <CalendarIcon />
                <Text>Due: {new Date(task.dueDate).toLocaleDateString()}</Text>
              </HStack>
            )}
          </Box>
          <HStack ml={2}>
            <IconButton
              icon={<EditIcon />}
              size="sm"
              variant="ghost"
              colorScheme="gold"
              onClick={() => onEdit(task)}
            />
            <IconButton
              icon={<DeleteIcon />}
              size="sm"
              variant="ghost"
              colorScheme="red"
              onClick={() => onDelete(task.id)}
            />
          </HStack>
        </Flex>
      </CardBody>
    </Card>
  );
}
