import { Box, Flex, useDisclosure } from '@chakra-ui/react';
import { Outlet } from 'react-router-dom';
import PortalSidebar from './PortalSidebar';
import PortalMobileNav from './PortalMobileNav';
import PortalBottomNav from './PortalBottomNav';

export default function PortalLayout() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box minH="100vh" bg="gray.50">
      {/* Desktop Sidebar */}
      <PortalSidebar
        onClose={() => onClose()}
        display={{ base: 'none', md: 'block' }}
      />

      {/* Mobile Top Header */}
      <PortalMobileNav onOpen={onOpen} />

      {/* Main Content */}
      <Box
        ml={{ base: 0, md: 60 }}
        p={{ base: 2, md: 4 }}
        pb={{ base: 24, md: 4 }} // Extra bottom padding for mobile nav
        pt={{ base: 2, md: 4 }}
        minH="100vh"
      >
        <Outlet />
      </Box>

      {/* Mobile Bottom Navigation */}
      <PortalBottomNav />
    </Box>
  );
}
