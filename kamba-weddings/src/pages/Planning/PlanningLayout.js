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
} from '@chakra-ui/react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Sidebar, { planningNavSections } from './Sidebar';
import { HamburgerIcon, ChevronRightIcon, ChevronUpIcon } from '@chakra-ui/icons';

const MobileTopBar = (props) => {
  return (
    <Flex
      ml={{ base: 0, md: 60 }}
      px={{ base: 4, md: 24 }}
      height="20"
      alignItems="center"
      bg="white"
      borderBottomWidth="1px"
      borderBottomColor="gray.200"
      justifyContent="space-between"
      display={{ base: 'flex', md: 'none' }}
      {...props}>
      <Heading size="md" color="brand.500">MUCADO</Heading>
    </Flex>
  );
};

const MobileNavigateBar = ({ onOpen }) => (
  <Box
    position="fixed"
    left="50%"
    transform="translateX(-50%)"
    bottom="calc(env(safe-area-inset-bottom, 0px) + 12px)"
    display={{ base: 'block', md: 'none' }}
    zIndex={20}
  >
    <Button
      onClick={onOpen}
      variant="unstyled"
      minW="176px"
    >
      <Flex
        align="center"
        justify="center"
        gap={3}
        bg="rgba(255,255,255,0.92)"
        borderWidth="1px"
        borderColor="gray.200"
        backdropFilter="blur(14px)"
        rounded="full"
        px={5}
        py={3}
        shadow="0 10px 28px rgba(15, 23, 42, 0.16)"
      >
        <HamburgerIcon boxSize={4} color="gray.700" />
        <Text fontWeight="700" color="gray.800" lineHeight="1">
          Navigate
        </Text>
        <ChevronUpIcon boxSize={4} color="gray.500" />
      </Flex>
    </Button>
  </Box>
);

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
        <ModalHeader>Navigate</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={8}>
          <VStack align="stretch" spacing={6}>
            {planningNavSections.map((section) => (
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
                          <Icon as={item.icon} boxSize={4.5} />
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
        display={{ base: 'none', md: 'block' }}
      />
      <MobileNavigationModal isOpen={isOpen} onClose={onClose} />
      <MobileTopBar />
      <MobileNavigateBar onOpen={onOpen} />
      <Box ml={{ base: 0, md: 250 }} p={{ base: 4, md: 8 }} pb={{ base: 24, md: 8 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
