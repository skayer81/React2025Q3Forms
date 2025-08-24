import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UserCard } from './UserCard';
import { useUsersStore } from '../../store/useUsersStore';

vi.mock('../../store/useUsersStore');

describe('UserCard', () => {
  const mockUseUsersStore = vi.mocked(useUsersStore);

  global.URL.createObjectURL = vi.fn(() => 'mock-url');

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('shows placeholder when no user data', () => {
    mockUseUsersStore.mockReturnValue(null);

    render(<UserCard />);
  });

  it('displays user data when user exists', () => {
    const mockUser = {
      name: 'Test User',
      age: 25,
      email: 'test@example.com',
      gender: 'male',
      country: 'Germany',
      picture: new File(['test'], 'profile.png', { type: 'image/png' }),
      password: 'Password123!',
    };

    mockUseUsersStore.mockReturnValue(mockUser);

    render(<UserCard />);

    expect(screen.getByText('User Profile')).toBeInTheDocument();
    expect(screen.getByText('Name: Test User')).toBeInTheDocument();
    expect(screen.getByText('Age: 25')).toBeInTheDocument();
    expect(screen.getByText('Email: test@example.com')).toBeInTheDocument();
    expect(screen.getByText('Gender: male')).toBeInTheDocument();
    expect(screen.getByText('Country: Germany')).toBeInTheDocument();
  });
});
