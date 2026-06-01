import {
  Box,
  useDisclosure,
  Flex,
  Heading,
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  VStack,
  Text,
  Stack,
  HStack,
  Icon,
  SimpleGrid,
} from '@chakra-ui/react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar, { planningNavSections } from './Sidebar';
import {
  ChevronRightIcon,
  HamburgerIcon,
} from '@chakra-ui/icons';

const primaryMobileItems = planningNavSections[0].items.slice(0, 4);
const secondaryMobileSections = planningNavSections.map((section) => ({
  ...section,
  items: section.items.filter(
    (item) => !primaryMobileItems.some((primary) => primary.to === item.to)
  ),
})).filter((section) => section.items.length > 0);

const MobileTopBar = (props) => {
  return (
    <Flex
      ml={{ base: 0, lg: 60 }}
      px={{ base: 4, lg: 24 }}
      height="16"
      alignItems="center"
      bg="white"
      borderBottomWidth="1px"
      borderBottomColor="gray.200"
      justifyContent="space-between"
      display={{ base: 'flex', lg: 'none' }}
      {...props}>
      <Heading size="md" color="brand.500">MUCADO</Heading>
    </Flex>
  );
};

const MobilePrimaryNav = ({ onOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (item) => (
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );

  return (
  <Box
    position="fixed"
    left={0}
    right={0}
    bottom={0}
    display={{ base: 'block', lg: 'none' }}
    zIndex={20}
    bg="white"
    borderTopWidth="1px"
    borderColor="gray.200"
    px={2}
    pt={2}
    pb="calc(env(safe-area-inset-bottom, 0px) + 8px)"
    shadow="0 -10px 24px rgba(15, 23, 42, 0.08)"
  >
    <SimpleGrid columns={5} spacing={1}>
      {primaryMobileItems.map((item) => {
        const active = isActive(item);
        const ItemIcon = item.icon;

        return (
          <Button
            key={item.to}
            variant="ghost"
            h="56px"
            px={1}
            py={1}
            rounded="xl"
            color={active ? "brand.700" : "gray.600"}
            bg={active ? "gold.50" : "transparent"}
            _hover={{ bg: active ? "gold.50" : "gray.50" }}
            onClick={() => navigate(item.to)}
          >
            <Stack spacing={1} align="center">
              <Icon as={ItemIcon} boxSize="22px" fontSize="22px" flexShrink={0} />
              <Text fontSize="10px" lineHeight="1" fontWeight="700" noOfLines={1}>
                {item.label}
              </Text>
            </Stack>
          </Button>
        );
      })}
      <Button
        variant="ghost"
        h="56px"
        px={1}
        py={1}
        rounded="xl"
        color="gray.600"
        onClick={onOpen}
        _hover={{ bg: "gray.50" }}
      >
        <Stack spacing={1} align="center">
          <HamburgerIcon boxSize="22px" flexShrink={0} />
          <Text fontSize="10px" lineHeight="1" fontWeight="700">
            More
          </Text>
        </Stack>
      </Button>
    </SimpleGrid>
  </Box>
  );
};

const MobileNavigationModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigate = (to) => {
    navigate(to);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="full" motionPreset="slideInBottom">
      <ModalOverlay bg="blackAlpha.500" />
      <ModalContent
        mt="auto"
        mb={0}
        borderTopRadius="2xl"
        borderBottomRadius="none"
        maxH="78vh"
      >
        <ModalHeader>More Tools</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={8}>
          <VStack align="stretch" spacing={6}>
            {secondaryMobileSections.map((section) => (
              <Box key={section.key}>
                {section.heading && (
                  <Text
                    fontSize="xs"
                    fontWeight="bold"
                    color="gray.500"
                    letterSpacing="0.08em"
                    mb={3}
                  >
                    {section.heading}
                  </Text>
                )}
                <VStack align="stretch" spacing={2}>
                  {section.items.map((item) => {
                    const isActive =
                      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to);

                    return (
                      <Button
                        key={item.to}
                        onClick={() => handleNavigate(item.to)}
                        variant="ghost"
                        justifyContent="space-between"
                        h="auto"
                        py={3}
                        px={4}
                        rounded="xl"
                        bg={isActive ? 'brand.50' : 'transparent'}
                        color={isActive ? 'brand.700' : 'gray.700'}
                        borderWidth={isActive ? '1px' : '0px'}
                        borderColor={isActive ? 'brand.200' : 'transparent'}
                        fontWeight={isActive ? '700' : '500'}
                        _hover={{ bg: isActive ? 'brand.50' : 'gray.50' }}
                      >
                        <HStack spacing={3}>
                          <Icon as={item.icon} boxSize="20px" fontSize="20px" flexShrink={0} />
                          <Text>{item.label}</Text>
                        </HStack>
                        <ChevronRightIcon boxSize={5} />
                      </Button>
                    );
                  })}
                </VStack>
              </Box>
            ))}
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default function PlanningLayout() {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <Box minH="100vh" bg="gray.100">
      <Sidebar
        onClose={() => onClose()}
        display={{ base: 'none', lg: 'block' }}
      />
      <MobileNavigationModal isOpen={isOpen} onClose={onClose} />
      <MobileTopBar />
      <MobilePrimaryNav onOpen={onOpen} />
      <Box ml={{ base: 0, lg: 250 }} p={{ base: 4, md: 6, lg: 8 }} pb={{ base: 28, lg: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
