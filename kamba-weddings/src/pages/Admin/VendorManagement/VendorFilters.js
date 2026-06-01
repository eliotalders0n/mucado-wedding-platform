import {
  Card,
  CardBody,
  Grid,
  InputGroup,
  InputLeftElement,
  Input,
  Select,
  useColorModeValue,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";

const VendorFilters = ({
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
}) => {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <Card bg={cardBg} mb={6}>
      <CardBody>
        <Grid templateColumns={{ base: "1fr", md: "2fr 1fr 1fr" }} gap={4}>
          <InputGroup>
            <InputLeftElement>
              <SearchIcon color="gray.400" />
            </InputLeftElement>
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </InputGroup>

          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="rejected">Rejected</option>
          </Select>

          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="photography">Photography</option>
            <option value="catering">Catering</option>
            <option value="decoration">Decoration</option>
            <option value="music">Music</option>
            <option value="venue">Venue</option>
            <option value="bridal">Attire & Styling</option>
            <option value="makeup">Makeup</option>
            <option value="flowers">Flowers</option>
          </Select>
        </Grid>
      </CardBody>
    </Card>
  );
};

export default VendorFilters;
