import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Nabin’s portfolio content', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /exploring ai.*building what’s useful/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /nepali context-aware spell correction/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /aws certified solutions architect/i })).toBeInTheDocument();
});
