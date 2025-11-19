import { Stack, Input, Select } from "@chakra-ui/react";

export default function SearchAndFilter({
  searchTerm,
  filterStatus,
  rsvpStatuses,
  onSearchChange,
  onFilterChange,
}) {
  return (
    <Stack direction={{ base: "column", md: "row" }} spacing={4}>
      <Input
        placeholder="Search guests..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select value={filterStatus} onChange={(e) => onFilterChange(e.target.value)}>
        <option value="all">All Status</option>
        {rsvpStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </Select>
    </Stack>
  );
}
