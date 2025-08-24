import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { UnControlledForm } from './UncontrolledForm';
import { useUsersStore } from '../../store/useUsersStore';
import { validateFormData } from '../../utils/validateFormData';

vi.mock('../../store/useUsersStore');
vi.mock('../../utils/validateFormData');

describe('UnControlledForm', () => {
  const mockAddUser = vi.fn();
  const mockOnClose = vi.fn();
  const mockValidateFormData = vi.mocked(validateFormData);

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useUsersStore).mockReturnValue({
      addUser: mockAddUser,
    });
  });

  it('renders all required form fields', () => {
    render(<UnControlledForm onClose={mockOnClose} />);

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
    it('shows validation errors for invalid data', async () => {
      const user = userEvent.setup();
      mockValidateFormData.mockResolvedValue({
        isValid: false,
        data: null,
        errors: {
          name: 'Name is required',
          email: 'Invalid email format',
        },
      });

      render(<UnControlledForm onClose={mockOnClose} />);

      await user.click(screen.getByRole('button', { name: /submit/i }));

      await waitFor(() => {
        expect(screen.getByText('Name is required')).toBeInTheDocument();
        expect(screen.getByText('Invalid email format')).toBeInTheDocument();
      });
    });

    it('clears errors when validation passes', async () => {
      const user = userEvent.setup();

      mockValidateFormData.mockResolvedValueOnce({
        isValid: false,
        data: null,
        errors: { name: 'Name is required' },
      });

      mockValidateFormData.mockResolvedValueOnce({
        isValid: true,
        data: null,
        errors: {},
      });

      render(<UnControlledForm onClose={mockOnClose} />);

      await user.click(screen.getByRole('button', { name: /submit/i }));
      await waitFor(() => {
        expect(screen.getByText('Name is required')).toBeInTheDocument();
      });

      await user.type(screen.getByLabelText(/name/i), 'John Doe');
      await user.click(screen.getByRole('button', { name: /submit/i }));

      await waitFor(() => {
        expect(screen.queryByText('Name is required')).not.toBeInTheDocument();
      });
    });
  });
});
