import { render, screen } from '@testing-library/react';
import { ChakraProvider } from '@chakra-ui/react';
import App from './App';
import kambaTheme from './theme';

test('renders MUCADO branding', async () => {
  render(
    <ChakraProvider theme={kambaTheme}>
      <App />
    </ChakraProvider>
  );

  const brandImages = await screen.findAllByAltText(/MUCADO/i);
  expect(brandImages.length).toBeGreaterThan(0);
});
