import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MUCADO branding', () => {
  render(<App />);
  const brandImages = screen.getAllByAltText(/MUCADO/i);
  expect(brandImages.length).toBeGreaterThan(0);
});
