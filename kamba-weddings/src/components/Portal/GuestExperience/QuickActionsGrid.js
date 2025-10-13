import {
  Text,
  Heading,
  Button,
  Card,
  CardBody,
  SimpleGrid,
  Icon,
} from "@chakra-ui/react";
import { ViewIcon, TimeIcon, ArrowUpIcon } from "@chakra-ui/icons";
import { Link as RouterLink } from "react-router-dom";

/**
 * Quick action item component
 * @param {object} icon - Chakra icon component
 * @param {string} iconColor - Icon color
 * @param {string} title - Action title
 * @param {string} description - Action description
 * @param {string} buttonText - Button label
 * @param {string} linkTo - Route path
 * @param {string} colorScheme - Button color scheme
 */
function ActionCard({ icon, iconColor, title, description, buttonText, linkTo, colorScheme }) {
  return (
    <Card
      variant="outline"
      _hover={{ shadow: "lg", transform: "translateY(-2px)" }}
      transition="all 0.2s"
    >
      <CardBody textAlign="center" py={{ base: 6, md: 8 }}>
        <Icon
          as={icon}
          boxSize={{ base: 10, md: 12 }}
          color={iconColor}
          mb={4}
        />
        <Heading size="md" mb={3} color="gray.800">
          {title}
        </Heading>
        <Text fontSize="sm" color="gray.600" mb={4}>
          {description}
        </Text>
        <Button
          as={RouterLink}
          to={linkTo}
          colorScheme={colorScheme}
          variant="outline"
          size="sm"
          width="full"
        >
          {buttonText}
        </Button>
      </CardBody>
    </Card>
  );
}

/**
 * Quick actions grid component
 * @param {string} weddingId - Wedding ID for routing
 * @param {number} totalPhotos - Total number of photos in gallery
 */
export default function QuickActionsGrid({ weddingId, totalPhotos }) {
  const actions = [
    {
      icon: ViewIcon,
      iconColor: "brand.500",
      title: "View Gallery",
      description: `Browse ${totalPhotos} photos shared by guests`,
      buttonText: "Open Gallery",
      linkTo: `/portal/${weddingId}/gallery`,
      colorScheme: "brand",
    },
    {
      icon: TimeIcon,
      iconColor: "gold.500",
      title: "Wedding Timeline",
      description: "See what's happening and when",
      buttonText: "View Timeline",
      linkTo: `/portal/${weddingId}/timeline`,
      colorScheme: "gold",
    },
    {
      icon: ArrowUpIcon,
      iconColor: "elegant.500",
      title: "Share Photos",
      description: "Upload your favorite moments",
      buttonText: "Upload Photos",
      linkTo: `/portal/${weddingId}/uploads`,
      colorScheme: "elegant",
    },
  ];

  return (
    <Card>
      <CardBody>
        <Heading size="lg" mb={6} color="gray.800" textAlign="center">
          What would you like to do?
        </Heading>
        <SimpleGrid
          columns={{ base: 1, sm: 2, md: 2, lg: 3 }}
          spacing={{ base: 4, md: 6 }}
        >
          {actions.map((action, index) => (
            <ActionCard key={index} {...action} />
          ))}
        </SimpleGrid>
      </CardBody>
    </Card>
  );
}
