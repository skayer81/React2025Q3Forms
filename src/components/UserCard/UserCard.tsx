import styles from './UserCard.module.css';
import { useUsersStore } from '../../store/useUsersStore';

export const UserCard = () => {
  const user = useUsersStore((state) => state.user);

  if (!user) {
    return (
      <div className={styles.container}>
        <p className={styles.placeholder}>
          No user data yet. Submit a form to see data here.
        </p>
      </div>
    );
  }

  return (
    <div className={`${styles.card}`}>
      <div className={styles.header}>
        <h3>User Profile </h3>
      </div>

      <div className={styles.content}>
        {user.picture && (
          <div className={styles.imageContainer}>
            <img
              src={URL.createObjectURL(user.picture)}
              alt="Profile"
              className={styles.image}
            />
          </div>
        )}

        <div className={styles.details}>
          <p>Name: {user.name}</p>
          <p>Age: {user.age}</p>
          <p>Email: {user.email}</p>
          <p>Gender: {user.gender}</p>
          <p>Country: {user.country}</p>
        </div>
      </div>
    </div>
  );
};
