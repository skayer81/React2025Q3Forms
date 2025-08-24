import { useRef, useState } from 'react';
import styles from './UncontrolledForm.module.css';
import { UserData, useUsersStore } from '../../store/useUsersStore';
import { validateFormData } from '../../utils/validateFormData';

const getStringValue = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  if (typeof value !== 'string') {
    throw new Error(
      `Expected string for key "${key}", but got ${typeof value}`
    );
  }
  return value;
};

const getFileValue = (formData: FormData, key: string): File => {
  const value = formData.get(key);
  if (!(value instanceof File)) {
    throw new Error(`Expected File for key "${key}", but got ${typeof value}`);
  }
  return value;
};

export const UnControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const addUser = useUsersStore((state) => state.addUser);
  const [errors, setErrors] = useState<Record<string, string>>({});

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

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    if (formRef.current === null) return;

    const formData = new FormData(formRef.current);

    const validationResult = await validateFormData(formData, {
      schemaType: 'uncontrolled',
    });

    if (!validationResult.isValid) {
      setErrors(validationResult.errors || {});
      return;
    }

    try {
      const data: UserData = {
        name: getStringValue(formData, 'name'),
        age: Number(getStringValue(formData, 'age')),
        email: getStringValue(formData, 'email'),
        password: getStringValue(formData, 'password'),
        gender: getStringValue(formData, 'gender'),
        picture: getFileValue(formData, 'picture'),
        country: getStringValue(formData, 'country'),
        // terms: getBooleanValue(formData, 'acceptTerms'),
      };

      console.log('Validated data:', data);
      addUser(data);
      onClose();
    } catch (error) {
      console.error('Error processing form data:', error);
    }
  };

  const getError = (fieldName: string) => {
    return errors[fieldName] ? (
      <div className={styles.error}>{errors[fieldName]}</div>
    ) : null;
  };

  return (
    <>
      <h2>Uncontrolled Form</h2>
      <form
        ref={formRef}
        onSubmit={onSubmit}
        className={styles.form}
        noValidate
        autoComplete="on"
      >
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Name
          </label>
          <input type="text" id="name" name="name" className={styles.input} />
          {getError('name')}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="age" className={styles.label}>
            Age
          </label>
          <input type="number" id="age" name="age" className={styles.input} />
          {getError('age')}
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
          {getError('email')}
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
            autoComplete="new-password"
          />
          {getError('password')}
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
            autoComplete="new-password"
          />
          {getError('confirmPassword')}
        </div>

        <div className={styles.formGroup}>
          <fieldset>
            <legend className={styles.label}>Gender</legend>
            <div className={styles.radioGroup}>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  autoComplete="sex"
                />
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  autoComplete="sex"
                />
                Female
              </label>
            </div>
          </fieldset>
          {getError('gender')}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="country" className={styles.label}>
            Country
          </label>
          <select
            id="country"
            name="country"
            className={styles.select}
            autoComplete="country"
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {getError('country')}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="picture" className={styles.label}>
            Profile Picture
          </label>
          <input
            type="file"
            id="picture"
            name="picture"
            accept="image/jpeg,image/png,image/jpg"
            className={styles.fileInput}
          />
          {getError('picture')}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" name="acceptTerms" />I accept Terms and
            Conditions
          </label>
          {getError('acceptTerms')}
        </div>

        <button type="submit" className={styles.submitButton}>
          Submit
        </button>
      </form>
    </>
  );
};
