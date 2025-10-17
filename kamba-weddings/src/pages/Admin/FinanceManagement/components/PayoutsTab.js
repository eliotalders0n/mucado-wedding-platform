import {
  TabPanel,
  Card,
  CardBody,
  CardHeader,
  Heading,
  useColorModeValue,
} from "@chakra-ui/react";
import PayoutsTable from "./PayoutsTable";
import PayoutsTableFilters from "./PayoutsTableFilters";

const PayoutsTab = ({
  loading,
  payouts,
  openConfirmModal,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  dateFilter,
  setDateFilter,
}) => {
  const cardBg = useColorModeValue("white", "gray.800");

  return (
    <TabPanel px={0}>
      {/* Filters */}
      <Card bg={cardBg} mb={6}>
        <CardBody>
          <PayoutsTableFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            dateFilter={dateFilter}
            setDateFilter={setDateFilter}
          />
        </CardBody>
      </Card>

      {/* Payouts Table */}
      <Card bg={cardBg}>
        <CardHeader>
          <Heading size="md">Vendor Payouts</Heading>
        </CardHeader>
        <CardBody>
          <PayoutsTable
            loading={loading}
            payouts={payouts}
            openConfirmModal={openConfirmModal}
          />
        </CardBody>
      </Card>
    </TabPanel>
  );
};

export default PayoutsTab;
