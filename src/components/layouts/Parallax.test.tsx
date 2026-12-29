import { render, screen } from '@testing-library/react';

import Parallax from './Parallax';

jest.mock('framer-motion', () => ({
  motion: { div: 'div' },
  useReducedMotion: () => true,
  useScroll: () => ({ scrollY: 0 }),
  useSpring: () => 0,
  useTransform: () => 0,
}));

test('renders children when reduced motion is enabled', () => {
  render(<Parallax>Content</Parallax>);
  expect(screen.getByText('Content')).toBeVisible();
});
