import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders correctly with initial state', () => {
    render(<App />);

    expect(
      screen.getByRole('button', { name: 'controlled form' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'uncontrolled form' })
    ).toBeInTheDocument();
  });
});
