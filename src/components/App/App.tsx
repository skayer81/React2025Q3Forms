import { useState } from 'react';
import { ControlledForm } from '../ControlledForm/ControlledForm';
import { UnControlledForm } from '../UncontrolledForm/UncontrolledForm';
import { UserCard } from '../UserCard/UserCard';
import { Modal } from '../../components/Modal/Modal';
import styles from './App.module.css';

export default function App() {
  const [isControlledFormOpen, setIsControlledFormOpen] = useState(false);
  const [isUncontrolledFormOpen, setIsUncontrolledFormOpen] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.buttonsContainer}>
        <button
          className={styles.primaryButton}
          onClick={() => setIsControlledFormOpen(true)}
        >
          {' '}
          controlled form
        </button>
        <button
          className={styles.primaryButton}
          onClick={() => setIsUncontrolledFormOpen(true)}
        >
          {' '}
          uncontrolled form
        </button>
      </div>
      <Modal
        isOpen={isUncontrolledFormOpen}
        onClose={() => setIsUncontrolledFormOpen(false)}
        title="Uncontrolled form"
      >
        <UnControlledForm onClose={() => setIsUncontrolledFormOpen(false)} />
      </Modal>
      <Modal
        isOpen={isControlledFormOpen}
        onClose={() => setIsControlledFormOpen(false)}
        title="Controlled form"
      >
        <ControlledForm onClose={() => setIsControlledFormOpen(false)} />
      </Modal>
      <UserCard />
    </div>
  );
}
