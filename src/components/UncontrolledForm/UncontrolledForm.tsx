import { useRef } from 'react';
import styles from './UncontrolledForm.module.css';

export const UnControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const formRef = useRef<HTMLFormElement>(null);

  const countries = [
    'Germany',
    'France',
    'Italy',
    'Spain',
    'Russia',
    'Netherlands',
    'Switzerland',
    'Sweden',
    'Norway',
    'Denmark',
    'Finland',
    'Poland',
  ].sort();

  const onSubmit = () => {
    onClose();
  };

  return (
    <>
      <h2>Uncontrolled Form</h2>
      <form
        ref={formRef}
        onSubmit={onSubmit}
        className={styles.form}
        noValidate
      >
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Name
          </label>
          <input type="text" id="name" name="name" className={styles.input} />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="age" className={styles.label}>
            Age
          </label>
          <input type="number" id="age" name="age" className={styles.input} />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <fieldset>
            <legend className={styles.label}>Gender</legend>
            <div className={styles.radioGroup}>
              <label>
                <input type="radio" name="gender" value="male" />
                Male
              </label>
              <label>
                <input type="radio" name="gender" value="female" />
                Female
              </label>
            </div>
          </fieldset>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="country" className={styles.label}>
            Country
          </label>
          <select id="country" name="country" className={styles.select}>
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="profilePicture" className={styles.label}>
            Profile Picture
          </label>
          <input
            type="file"
            id="profilePicture"
            name="profilePicture"
            accept="image/jpeg,image/png,image/jpg"
            className={styles.fileInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" name="acceptTerms" />I accept Terms and
            Conditions
          </label>
        </div>

        <button type="submit" className={styles.submitButton}>
          Submit
        </button>
      </form>
    </>
  );
};
