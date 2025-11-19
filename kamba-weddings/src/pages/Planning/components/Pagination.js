import { HStack, Button, Text } from "@chakra-ui/react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  onPreviousPage,
  onNextPage,
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <HStack
      justify="space-between"
      align="center"
      mt={6}
      pt={6}
      borderTop="1px solid"
      borderColor="gray.200"
    >
      <Button
        onClick={onPreviousPage}
        isDisabled={currentPage === 1}
        size="sm"
        variant="outline"
        colorScheme="gold"
      >
        Previous
      </Button>

      <HStack spacing={2}>
        {/* Show page numbers */}
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          // Show first page, last page, current page, and pages around current
          const showPage =
            page === 1 ||
            page === totalPages ||
            (page >= currentPage - 1 && page <= currentPage + 1);

          // Show ellipsis
          const showEllipsisBefore = page === currentPage - 2 && currentPage > 3;
          const showEllipsisAfter =
            page === currentPage + 2 && currentPage < totalPages - 2;

          if (!showPage && !showEllipsisBefore && !showEllipsisAfter) {
            return null;
          }

          if (showEllipsisBefore || showEllipsisAfter) {
            return (
              <Text key={`ellipsis-${page}`} px={2} color="gray.500">
                ...
              </Text>
            );
          }

          return (
            <Button
              key={page}
              onClick={() => onPageChange(page)}
              size="sm"
              variant={currentPage === page ? "solid" : "outline"}
              colorScheme="gold"
              minW="40px"
            >
              {page}
            </Button>
          );
        })}
      </HStack>

      <Button
        onClick={onNextPage}
        isDisabled={currentPage === totalPages}
        size="sm"
        variant="outline"
        colorScheme="gold"
      >
        Next
      </Button>
    </HStack>
  );
}
