import { extendTheme } from '@chakra-ui/react';

const kambaTheme = extendTheme({
  colors: {
    brand: {
      50: '#ffffff',
      100: '#f8f8f8',
      200: '#f0f0f0',
      300: '#e8e8e8',
      400: '#d0d0d0',
      500: '#000000', // Primary black
      600: '#1a1a1a',
      700: '#333333',
      800: '#4d4d4d',
      900: '#666666',
    },
    gold: {
      50: '#fffdf0',
      100: '#fefce8',
      200: '#fef3c7',
      300: '#fde68a',
      400: '#f9d71c',
      500: '#d4af37', // Primary gold
      600: '#b8860b',
      700: '#a0681a',
      800: '#8b5a0d',
      900: '#723707',
    },
    elegant: {
      50: '#ffffff',
      100: '#f9f9f9',
      200: '#f3f3f3',
      300: '#e8e8e8',
      400: '#d4d4d4',
      500: '#a0a0a0',
      600: '#707070',
      700: '#4a4a4a',
      800: '#2d2d2d',
      900: '#1a1a1a',
    }
  },
  fonts: {
    heading: "'DM Sans', sans-serif",
    body: "'DM Sans', sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: 'white',
        color: '#000000',
        fontSize: '15px',
        lineHeight: '1.7',
      },
      'h1, h2, h3, h4, h5, h6': {
        color: '#000000',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: 'semibold',
        borderRadius: 'lg',
      },
      variants: {
        solid: (props) => ({
          bg: props.colorScheme === 'brand' ? 'brand.500' : props.colorScheme === 'gold' ? 'gold.500' : undefined,
          color: props.colorScheme === 'brand' ? 'white' : props.colorScheme === 'gold' ? 'white' : 'white',
          _hover: {
            bg: props.colorScheme === 'brand' ? 'brand.600' : props.colorScheme === 'gold' ? 'gold.600' : undefined,
            transform: 'translateY(-1px)',
          },
        }),
        outline: (props) => ({
          borderColor: props.colorScheme === 'brand' ? 'brand.500' : props.colorScheme === 'gold' ? 'gold.500' : undefined,
          color: props.colorScheme === 'brand' ? 'brand.500' : props.colorScheme === 'gold' ? 'gold.500' : undefined,
          _hover: {
            bg: props.colorScheme === 'brand' ? 'elegant.100' : props.colorScheme === 'gold' ? 'gold.50' : undefined,
          },
        }),
      },
    },
    Card: {
      baseStyle: {
        container: {
          borderRadius: 'xl',
          boxShadow: 'lg',
          overflow: 'hidden',
        },
      },
    },
  },
});

export default kambaTheme;