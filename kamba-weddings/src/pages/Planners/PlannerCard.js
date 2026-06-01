import {
  Card,
  CardBody,
  HStack,
  VStack,
  Heading,
  Text,
  Avatar,
  Wrap,
  WrapItem,
  Tag,
} from "@chakra-ui/react";
import { StarIcon } from "@chakra-ui/icons";
import { useNavigate } from "react-router-dom";

export default function PlannerCard({ planner }) {
  const navigate = useNavigate();

  const avatarSrc = planner.portfolio?.photos?.[0]?.downloadURL || null;
  const rating = planner.averageRating || 0;
  const reviews = planner.totalReviews || 0;
  const city = planner.business?.address?.city || "";
  const region = planner.business?.address?.region || "";
  const location = [city, region].filter(Boolean).join(", ");

  return (
    <Card
      shadow="lg"
      variant="outline"
      cursor="pointer"
      _hover={{ shadow: "xl", transform: "translateY(-2px)" }}
      transition="all 0.2s"
      onClick={() => navigate(`/planners/${planner.id}`)}
    >
      <CardBody>
        <HStack spacing={4} align="start">
          <Avatar
            size="lg"
            name={planner.business?.name || "Planner"}
            src={avatarSrc}
            bg="gold.500"
            color="white"
          />
          <VStack align="start" spacing={1} flex={1}>
            <Heading size="sm" color="brand.500" noOfLines={1}>
              {planner.business?.name || "Event Professional"}
            </Heading>
            {planner.business?.tagline && (
              <Text fontSize="sm" color="gray.600" noOfLines={1}>
                {planner.business.tagline}
              </Text>
            )}
            <HStack spacing={1}>
              {Array(5)
                .fill("")
                .map((_, i) => (
                  <StarIcon
                    key={i}
                    boxSize={3}
                    color={i < Math.round(rating) ? "gold.500" : "gray.300"}
                  />
                ))}
              <Text fontSize="xs" color="gray.500">
                ({reviews})
              </Text>
            </HStack>
            {planner.services?.specialties?.length > 0 && (
              <Wrap mt={1}>
                {planner.services.specialties.slice(0, 3).map((s) => (
                  <WrapItem key={s}>
                    <Tag size="sm" colorScheme="gold" variant="subtle">
                      {s}
                    </Tag>
                  </WrapItem>
                ))}
              </Wrap>
            )}
            {location && (
              <Text fontSize="xs" color="gray.500">
                {location}
              </Text>
            )}
          </VStack>
        </HStack>
      </CardBody>
    </Card>
  );
}
