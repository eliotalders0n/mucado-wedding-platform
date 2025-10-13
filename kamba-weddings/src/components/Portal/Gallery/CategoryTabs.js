import {
  Box,
  Text,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  Badge,
  HStack,
} from "@chakra-ui/react";
import AlbumGrid from "./AlbumGrid";
import { GALLERY_CATEGORIES } from "../../../utils/photoUtils";

/**
 * Category tabs for filtering photos by wedding event category
 * @param {object} photos - Object with photos grouped by category
 * @param {boolean} loading - Loading state for photos
 */
export default function CategoryTabs({ photos, loading }) {
  return (
    <Box bg="white" borderBottom="1px" borderColor="gray.100" px={2}>
      <Tabs variant="unstyled" colorScheme="brand">
        <TabList
          overflowX="auto"
          overflowY="hidden"
          sx={{
            "&::-webkit-scrollbar": { display: "none" },
            scrollbarWidth: "none",
          }}
        >
          {GALLERY_CATEGORIES.map((category) => {
            const count = photos[category.key]?.length || 0;
            return (
              <Tab
                key={category.key}
                _selected={{
                  color: "brand.600",
                  borderBottom: "2px solid",
                  borderColor: "brand.600",
                }}
                whiteSpace="nowrap"
                px={4}
                py={3}
                fontSize="sm"
                fontWeight="semibold"
              >
                <HStack spacing={1}>
                  <Text>{category.emoji}</Text>
                  <Text>{category.label.replace(/^[^\s]+\s/, "")}</Text>
                  {!loading && count > 0 && category.key !== "all" && (
                    <Badge
                      colorScheme="brand"
                      variant="solid"
                      borderRadius="full"
                      fontSize="xs"
                      minW="20px"
                      h="20px"
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      {count}
                    </Badge>
                  )}
                </HStack>
              </Tab>
            );
          })}
        </TabList>

        <TabPanels>
          {GALLERY_CATEGORIES.map((category) => (
            <TabPanel key={category.key} p={4}>
              <AlbumGrid
                photos={photos[category.key] || []}
                loading={loading}
              />
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Box>
  );
}
