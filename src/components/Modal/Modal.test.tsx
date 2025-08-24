import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Modal } from './Modal';

describe('Modal Portal Behavior', () => {
  const mockOnClose = vi.fn();

  it('renders modal content outside of main component tree', () => {
    render(
      <div data-testid="main-app">
        <Modal isOpen={true} onClose={mockOnClose} title="Test">
          <div>Modal Content</div>
        </Modal>
      </div>
    );

    const modalContent = screen.getByText('Modal Content');

    expect(document.body).toContainElement(modalContent);
  });

  it('removes portal content when modal is closed', () => {
    const { rerender } = render(
      <Modal isOpen={true} onClose={mockOnClose} title="Test">
        <div>Modal Content</div>
      </Modal>
    );

    expect(screen.getByText('Modal Content')).toBeInTheDocument();

    rerender(
      <Modal isOpen={false} onClose={mockOnClose} title="Test">
        <div>Modal Content</div>
      </Modal>
    );

    expect(screen.queryByText('Modal Content')).not.toBeInTheDocument();
  });
});
