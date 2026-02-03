import { useState, useEffect, useMemo } from "react";
import {
  Container,
  Stack,
  Heading,
  Text,
  SimpleGrid,
  Input,
  Select,
  HStack,
  Flex,
  VStack,
  Spinner,
  Box,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import { getPublicPlanners } from "../../firebase/plannerDirectoryFirestore";
import PlannerCard from "./PlannerCard";

export default function PlannerDirectory() {
  const [planners, setPlanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("");

  useEffect(() => {
    const fetchPlanners = async () => {
      setIsLoading(true);
      const data = await getPublicPlanners();
      setPlanners(data);
      setIsLoading(false);
    };
    fetchPlanners();
  }, []);

  // Extract unique regions and specialties for filter dropdowns
  const regions = useMemo(() => {
    const set = new Set();
    planners.forEach((p) => {
      const city = p.business?.address?.city;
      if (city) set.add(city);
    });
    return Array.from(set).sort();
  }, [planners]);

  const specialties = useMemo(() => {
    const set = new Set();
    planners.forEach((p) => {
      (p.services?.specialties || []).forEach((s) => set.add(s));
    });
    return Array.from(set).sort();
  }, [planners]);

  // Client-side filtering
  const filtered = useMemo(() => {
    return planners.filter((p) => {
      const name = (p.business?.name || "").toLowerCase();
      const tagline = (p.business?.tagline || "").toLowerCase();
      const matchSearch =
        !search ||
        name.includes(search.toLowerCase()) ||
        tagline.includes(search.toLowerCase());

      const matchRegion =
        !regionFilter || p.business?.address?.city === regionFilter;

      const matchSpecialty =
        !specialtyFilter ||
        (p.services?.specialties || []).includes(specialtyFilter);

      return matchSearch && matchRegion && matchSpecialty;
    });
  }, [planners, search, regionFilter, specialtyFilter]);

  if (isLoading) {
    return (
      <Container maxW="7xl" py={16}>
        <Flex justify="center" align="center" minH="300px">
          <VStack spacing={4}>
            <Spinner size="xl" color="gold.500" thickness="3px" />
            <Text color="gray.600">Loading planners...</Text>
          </VStack>
        </Flex>
      </Container>
    );
  }

  return (
    <Container maxW="7xl" py={12}>
      <Stack spacing={8}>
        {/* Hero */}
        <Stack align="center" textAlign="center" spacing={3}>
          <Heading size="xl" color="brand.500">
            Find Your Perfect Wedding Planner
          </Heading>
          <Text fontSize="lg" color="gray.600" maxW="2xl">
            Browse our directory of professional wedding planners in Zambia.
            View their portfolios, read reviews, and send an inquiry.
          </Text>
        </Stack>

        {/* Filters */}
        <HStack
          spacing={4}
          flexWrap="wrap"
          bg="white"
          p={4}
          borderRadius="xl"
          shadow="sm"
        >
          <Input
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            maxW="300px"
            bg="white"
          />
          {regions.length > 0 && (
            <Select
              placeholder="All regions"
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              maxW="200px"
              bg="white"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          )}
          {specialties.length > 0 && (
            <Select
              placeholder="All specialties"
              value={specialtyFilter}
              onChange={(e) => setSpecialtyFilter(e.target.value)}
              maxW="200px"
              bg="white"
            >
              {specialties.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Select>
          )}
        </HStack>

        {/* Results */}
        {filtered.length === 0 ? (
          <Flex
            justify="center"
            align="center"
            minH="200px"
            bg="white"
            borderRadius="xl"
            shadow="sm"
          >
            <VStack spacing={2}>
              <Text fontSize="lg" color="gray.500">
                No planners found
              </Text>
              <Text fontSize="sm" color="gray.400">
                {planners.length === 0
                  ? "No planners have published their profiles yet."
                  : "Try adjusting your search or filters."}
              </Text>
            </VStack>
          </Flex>
        ) : (
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {filtered.map((planner) => (
              <PlannerCard key={planner.id} planner={planner} />
            ))}
          </SimpleGrid>
        )}
      </Stack>
    </Container>
  );
}
