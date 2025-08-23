import { useRef } from 'react';
import styles from './UncontrolledForm.module.css';
import { UserData, useUsersStore } from '../../store/useUsersStore';

const getStringValue = (formData: FormData, key: string): string => {
  const value = formData.get(key);
  if (typeof value !== 'string') {
    throw new Error(`
        Expected string for key "${key}", but got ${typeof value}`);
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

// const getBooleanValue = (formData: FormData, key: string): boolean => {
//   const value = formData.get(key);
//   return value === 'on';
// };

const convertFormDataToObject = (formData: FormData): UserData => {
  return {
    name: getStringValue(formData, 'name'),
    age: Number(getStringValue(formData, 'age')),
    email: getStringValue(formData, 'email'),
    password: getStringValue(formData, 'password'),
    //confirmPassword: getStringValue(formData, 'confirmPassword'),
    gender: getStringValue(formData, 'gender'),
    // terms: getBooleanValue(formData, 'terms'),
    picture: getFileValue(formData, 'picture'),
    country: getStringValue(formData, 'country'),
  };
};

export const UnControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const formRef = useRef<HTMLFormElement>(null);
  const addUser = useUsersStore((state) => state.addUser);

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

  const onSubmit = (e: React.FormEvent) => {
    //const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formRef.current === null) throw new Error();
    const formData = new FormData(formRef.current);
    console.log(formData);
    const data = convertFormDataToObject(formData);
    console.log(data);
    addUser({
      name: data.name,
      age: data.age,
      email: data.email,
      password: data.password,
      gender: data.gender,
      picture: data.picture,
      country: data.country,
    });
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
