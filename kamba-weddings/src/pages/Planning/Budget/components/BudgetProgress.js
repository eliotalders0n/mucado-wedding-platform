import {
  Card,
  CardHeader,
  CardBody,
  Flex,
  Box,
  Heading,
  Text,
  HStack,
  Button,
  NumberInput,
  NumberInputField,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Progress,
} from "@chakra-ui/react";
import { AddIcon, DownloadIcon, ChevronDownIcon } from "@chakra-ui/icons";

export default function BudgetProgress({
  totalBudget,
  budgetUsedPercentage,
  onUpdateTotalBudget,
  onAddItem,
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
            <Heading size="md">Budget Progress</Heading>
            <Text color="gray.600" fontSize="sm">
              Track your spending
            </Text>
          </Box>
          <HStack wrap="wrap" justify="flex-end">
            <NumberInput
              value={totalBudget}
              onChange={(val) => onUpdateTotalBudget(parseInt(val) || 0)}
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
              onClick={onAddItem}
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
  );
}
