import { render, screen } from '@testing-library/react';

import Navbar from './Navbar';

jest.mock('public/icons/ht-logo.svg', () => () => null);

test('links to the home section and resume', () => {
  const originalObserver = window.IntersectionObserver;
  window.IntersectionObserver = jest.fn(() => ({
    disconnect: jest.fn(),
    observe: jest.fn(),
    unobserve: jest.fn(),
  })) as unknown as typeof IntersectionObserver;

  try {
    render(<Navbar />);
    expect(screen.getByRole('link', { name: 'Homepage' })).toHaveAttribute(
      'href',
      '/#hero',
    );
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      '/resume.pdf',
    );
  } finally {
    window.IntersectionObserver = originalObserver;
  }
});
