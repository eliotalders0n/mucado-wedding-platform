import { Flex, Heading, Button } from '@chakra-ui/react';
import { ArrowBackIcon } from '@chakra-ui/icons';
import { useGuestAuth } from '../../contexts/GuestAuthContext';

export default function PortalMobileNav({ onOpen, ...rest }) {
  const { logoutGuest } = useGuestAuth();

  const handleExit = () => {
    if (window.confirm('Are you sure you want to exit the wedding portal?')) {
      logoutGuest();
    }
  };

  return (
    <Flex
      ml={{ base: 0, md: 60 }}
      px={{ base: 4, md: 24 }}
      height="16"
      alignItems="center"
      bg="white"
      borderBottomWidth="1px"
      borderBottomColor="gray.200"
      justifyContent="space-between"
      display={{ base: 'flex', md: 'none' }}
      position="sticky"
      top={0}
      zIndex={100}
      shadow="sm"
      {...rest}
    >
      <Heading size="sm" color="brand.600" fontWeight="700">
        Wedding Portal
      </Heading>

      <Button
        size="xs"
        variant="ghost"
        colorScheme="gray"
        leftIcon={<ArrowBackIcon />}
        onClick={handleExit}
        fontSize="xs"
      >
        Exit
      </Button>
    </Flex>
  );
};
