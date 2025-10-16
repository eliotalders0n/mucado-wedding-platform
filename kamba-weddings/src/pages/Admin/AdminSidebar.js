import React from 'react';
import { Box, VStack, Text, Icon, Flex, Badge } from '@chakra-ui/react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiHome,
  FiUsers,
  FiShield,
  FiHeart,
  FiSettings,
  FiBarChart,
  FiImage,
  FiUserCheck
} from 'react-icons/fi';
import { useRBAC } from '../../contexts/RBACContext';

const AdminSidebar = () => {
  const location = useLocation();
  const { hasPermission, isSuperAdmin } = useRBAC();

  const menuItems = [
    {
      path: '/admin',
      label: 'Dashboard',
      icon: FiHome,
      permission: null // Always visible to admins
    },
    {
      path: '/admin/users',
      label: 'User Management',
      icon: FiUsers,
      permission: 'users.read'
    },
    {
      path: '/admin/roles',
      label: 'Role Management',
      icon: FiShield,
      permission: null, // Only for super admins
      superAdminOnly: true
    },
    {
      path: '/admin/weddings',
      label: 'Wedding Management',
      icon: FiHeart,
      permission: 'weddings.read'
    },
    {
      path: '/admin/guests',
      label: 'Guest Management',
      icon: FiUserCheck,
      permission: 'guests.read'
    },
    {
      path: '/admin/photos',
      label: 'Photo Management',
      icon: FiImage,
      permission: 'photos.read'
    },
    {
      path: '/admin/analytics',
      label: 'Analytics & Reports',
      icon: FiBarChart,
      permission: 'reports.read'
    },
    {
      path: '/admin/settings',
      label: 'System Settings',
      icon: FiSettings,
      permission: 'settings.read'
    }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const canAccess = (item) => {
    if (item.superAdminOnly) {
      return isSuperAdmin();
    }
    if (!item.permission) {
      return true;
    }
    return hasPermission(item.permission);
  };

  return (
    <Box
      w="280px"
      bg="white"
      borderRight="1px"
      borderColor="gray.200"
      h="100vh"
      position="fixed"
      left={0}
      top={0}
      overflowY="auto"
    >
      {/* Logo/Header */}
      <Box p={6} borderBottom="1px" borderColor="gray.200">
        <Text fontSize="2xl" fontWeight="bold" color="brand.black">
          Admin Panel
        </Text>
        <Text fontSize="sm" color="gray.600" mt={1}>
          Kamba Weddings
        </Text>
      </Box>

      {/* Navigation Items */}
      <VStack spacing={1} align="stretch" p={4}>
        {menuItems.map((item) => {
          if (!canAccess(item)) return null;

          const active = isActive(item.path);

          return (
            <Link key={item.path} to={item.path}>
              <Flex
                align="center"
                p={3}
                borderRadius="md"
                bg={active ? 'brand.gold' : 'transparent'}
                color={active ? 'white' : 'gray.700'}
                _hover={{
                  bg: active ? 'brand.gold' : 'gray.100',
                  color: active ? 'white' : 'brand.black'
                }}
                transition="all 0.2s"
                cursor="pointer"
              >
                <Icon as={item.icon} boxSize={5} />
                <Text ml={3} fontWeight={active ? 'bold' : 'medium'} fontSize="sm">
                  {item.label}
                </Text>
                {item.superAdminOnly && (
                  <Badge ml="auto" colorScheme="red" fontSize="xs">
                    SA
                  </Badge>
                )}
              </Flex>
            </Link>
          );
        })}
      </VStack>

      {/* Footer */}
      <Box p={4} mt="auto" borderTop="1px" borderColor="gray.200">
        <Text fontSize="xs" color="gray.500" textAlign="center">
          Powered by Appfusion Studio
        </Text>
      </Box>
    </Box>
  );
};

export default AdminSidebar;
