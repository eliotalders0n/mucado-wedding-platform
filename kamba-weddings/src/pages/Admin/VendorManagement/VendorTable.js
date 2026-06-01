import {
  Card,
  CardHeader,
  CardBody,
  Heading,
  HStack,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Badge,
  Text,
  VStack,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Button,
  useColorModeValue,
} from "@chakra-ui/react";
import {
  ViewIcon,
  EditIcon,
  CheckIcon,
  CloseIcon,
  StarIcon,
  ChevronDownIcon,
} from "@chakra-ui/icons";

const VendorTable = ({
  filteredVendors,
  loading,
  onViewDetails,
  onEdit,
  onApprove,
  onReject,
  onToggleStatus,
  onViewAnalytics,
}) => {
  const cardBg = useColorModeValue("white", "gray.800");

  const getCategoryIcon = (category) => {
    switch (category) {
      case "photography":
        return "📸";
      case "catering":
        return "🍽️";
      case "decoration":
        return "🎨";
      case "music":
        return "🎵";
      case "venue":
        return "🏛️";
      case "bridal":
        return "✨";
      case "makeup":
        return "💄";
      case "flowers":
        return "💐";
      default:
        return "🎉";
    }
  };

  const getCategoryLabel = (category) => {
    if (category === "bridal") return "Attire & Styling";
    return category;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "green";
      case "pending":
        return "yellow";
      case "suspended":
        return "red";
      case "rejected":
        return "gray";
      default:
        return "gray";
    }
  };

  return (
    <Card bg={cardBg}>
      <CardHeader>
        <HStack justify="space-between">
          <Heading size="md">Vendors ({filteredVendors.length})</Heading>
        </HStack>
      </CardHeader>
      <CardBody>
        <TableContainer minH="50vh">
          <Table variant="simple">
            <Thead>
              <Tr>
                <Th>Vendor</Th>
                <Th>Category</Th>
                <Th>Contact</Th>
                <Th>Status</Th>
                <Th>Joined</Th>
                <Th>Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {loading ? (
                <Tr>
                  <Td colSpan={6} textAlign="center" py={8}>
                    Loading vendors...
                  </Td>
                </Tr>
              ) : filteredVendors.length === 0 ? (
                <Tr>
                  <Td colSpan={6} textAlign="center" py={8}>
                    <Text color="gray.500">No vendors found</Text>
                  </Td>
                </Tr>
              ) : (
                filteredVendors.map((vendor) => (
                  <Tr key={vendor.id}>
                    <Td>
                      <HStack>
                        <Avatar
                          size="sm"
                          name={vendor.businessName || vendor.name}
                          src={vendor.avatar}
                        />
                        <VStack align="start" spacing={0}>
                          <Text fontWeight="semibold" fontSize="sm">
                            {vendor.businessName || vendor.name}
                          </Text>
                          <Text fontSize="xs" color="gray.600">
                            {vendor.name !== vendor.businessName && vendor.name}
                          </Text>
                        </VStack>
                      </HStack>
                    </Td>
                    <Td>
                      <HStack>
                        <Text>{getCategoryIcon(vendor.category)}</Text>
                        <Text fontSize="sm">{getCategoryLabel(vendor.category)}</Text>
                      </HStack>
                    </Td>
                    <Td>
                      <VStack align="start" spacing={0}>
                        <Text fontSize="sm">{vendor.email}</Text>
                        <Text fontSize="xs" color="gray.600">
                          {vendor.phone}
                        </Text>
                      </VStack>
                    </Td>
                    <Td>
                      <Badge colorScheme={getStatusColor(vendor.status)}>
                        {vendor.status}
                      </Badge>
                    </Td>
                    <Td>
                      <Text fontSize="sm">
                        {vendor.createdAt?.toLocaleDateString()}
                      </Text>
                    </Td>
                    <Td>
                      <Menu>
                        <MenuButton
                          as={Button}
                          size="sm"
                          variant="ghost"
                          rightIcon={<ChevronDownIcon />}
                        >
                          Actions
                        </MenuButton>
                        <MenuList>
                          <MenuItem
                            icon={<ViewIcon />}
                            onClick={() => onViewDetails(vendor)}
                          >
                            View Details
                          </MenuItem>
                          {vendor.status === "pending" && (
                            <>
                              <MenuItem
                                icon={<CheckIcon />}
                                onClick={() => onApprove(vendor.id)}
                              >
                                Approve
                              </MenuItem>
                              <MenuItem
                                icon={<CloseIcon />}
                                onClick={() => onReject(vendor.id)}
                              >
                                Reject
                              </MenuItem>
                            </>
                          )}
                          {vendor.status === "active" && (
                            <MenuItem
                              icon={<CloseIcon />}
                              color="orange.500"
                              onClick={() => onToggleStatus(vendor.id, "active")}
                            >
                              Suspend
                            </MenuItem>
                          )}
                          {vendor.status === "suspended" && (
                            <MenuItem
                              icon={<CheckIcon />}
                              color="green.500"
                              onClick={() =>
                                onToggleStatus(vendor.id, "suspended")
                              }
                            >
                              Reactivate
                            </MenuItem>
                          )}
                          <MenuItem
                            icon={<EditIcon />}
                            onClick={() => onEdit(vendor)}
                          >
                            Edit Details
                          </MenuItem>
                          <MenuItem
                            icon={<StarIcon />}
                            onClick={() => onViewAnalytics(vendor)}
                          >
                            View Analytics
                          </MenuItem>
                        </MenuList>
                      </Menu>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </TableContainer>
      </CardBody>
    </Card>
  );
};

export default VendorTable;
