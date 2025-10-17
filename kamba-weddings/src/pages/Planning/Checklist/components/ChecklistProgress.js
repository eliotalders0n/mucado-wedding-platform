import {
  Card,
  CardHeader,
  CardBody,
  Flex,
  Box,
  Heading,
  Text,
  Button,
  Progress,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";

export default function ChecklistProgress({
  completedTasks,
  totalTasks,
  progressPercentage,
  onAddTask,
}) {
  return (
    <Card>
      <CardHeader>
        <Flex
          justify="space-between"
          align={{ base: "flex-start", sm: "center" }}
          direction={{ base: "column", sm: "row" }}
          gap={2}
        >
          <Box mb={{ base: 2, sm: 0 }}>
            <Heading size="md">Your Progress</Heading>
            <Text color="gray.600">
              {completedTasks} of {totalTasks} tasks completed
            </Text>
          </Box>
          <Button
            leftIcon={<AddIcon />}
            colorScheme="gold"
            onClick={onAddTask}
            size="sm"
          >
            Add Task
          </Button>
        </Flex>
      </CardHeader>
      <CardBody pt={0}>
        <Progress
          value={progressPercentage}
          colorScheme="gold"
          size="lg"
          rounded="md"
          mb={2}
        />
        <Text fontSize="sm" color="gray.600">
          {progressPercentage}% complete
        </Text>
      </CardBody>
    </Card>
  );
}
