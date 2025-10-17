import {
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
} from "@chakra-ui/react";

export default function BudgetStats({
  totalBudget,
  totalBudgeted,
  totalActual,
  remainingBudget,
  budgetUsedPercentage,
}) {
  return (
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
        <StatNumber color="red.500">K{totalActual.toLocaleString()}</StatNumber>
        <StatHelpText>{budgetUsedPercentage}% of budget</StatHelpText>
      </Stat>
      <Stat>
        <StatLabel>Remaining</StatLabel>
        <StatNumber color={remainingBudget >= 0 ? "green.500" : "red.500"}>
          K{remainingBudget.toLocaleString()}
        </StatNumber>
      </Stat>
    </SimpleGrid>
  );
}
