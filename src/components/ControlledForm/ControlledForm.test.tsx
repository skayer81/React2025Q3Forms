import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ControlledForm } from './ControlledForm';
import { useUsersStore } from '../../store/useUsersStore';

vi.mock('../../store/useUsersStore');

describe('ControlledForm', () => {
  const mockAddUser = vi.fn();
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useUsersStore).mockReturnValue({
      addUser: mockAddUser,
    });
  });

  it('renders all required form fields', () => {
    render(<ControlledForm onClose={mockOnClose} />);

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Age')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
    expect(screen.getByLabelText('Profile Picture')).toBeInTheDocument();
    expect(
      screen.getByLabelText('I accept Terms and Conditions')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument();
  });

  describe('field validation', () => {
    it('shows validation errors for required fields', async () => {
      const user = userEvent.setup();

      render(<ControlledForm onClose={mockOnClose} />);

      await user.click(screen.getByRole('button', { name: 'Submit' }));

      await waitFor(() => {
        expect(screen.getByText('Name is required')).toBeInTheDocument();
        expect(screen.getByText('Age must be a number')).toBeInTheDocument();
        expect(screen.getByText('Email is required')).toBeInTheDocument();
        expect(screen.getByText('Password is required')).toBeInTheDocument();
        expect(
          screen.getByText('Please select your gender')
        ).toBeInTheDocument();
        expect(
          screen.getByText('Please select your country')
        ).toBeInTheDocument();
        expect(
          screen.getByText('You must accept the Terms and Conditions')
        ).toBeInTheDocument();
      });
    });
  });
});
