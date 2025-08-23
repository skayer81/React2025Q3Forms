import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ControlledForm } from '../ControlledForm/ControlledForm';
import { UnControlledForm } from '../UncontrolledForm/UncontrolledForm';
import { UserCard } from '../UserCard/UserCard';

export default function App() {
  const [isControlledFormOpen, setIsControlledFormOpen] = useState(false);
  const [isUncontrolledFormOpen, setIsUncontrolledFormOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsControlledFormOpen(true)}>
        {' '}
        controlled form
      </button>
      <button onClick={() => setIsUncontrolledFormOpen(true)}>
        {' '}
        uncontrolled form
      </button>
      {isControlledFormOpen &&
        createPortal(
          <ControlledForm onClose={() => setIsControlledFormOpen(false)} />,
          document.body
        )}
      {isUncontrolledFormOpen &&
        createPortal(
          <UnControlledForm onClose={() => setIsUncontrolledFormOpen(false)} />,
          document.body
        )}
      <UserCard />
    </>
  );
}
