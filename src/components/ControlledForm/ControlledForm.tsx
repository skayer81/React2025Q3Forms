import { FieldErrors, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import styles from './ControlledForm.module.css';
import { UserData, useUsersStore } from '../../store/useUsersStore';
import { controlledSchema } from '../../utils/validationSchema';

export interface UserFormData {
  name: string;
  age: number;
  email: string;
  password: string;
  confirmPassword: string;
  gender: string;
  country: string;
  picture: FileList;
  acceptTerms: boolean;
}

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

export const ControlledForm = ({ onClose }: { onClose: VoidFunction }) => {
  const addUser = useUsersStore((state) => state.addUser);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
    setError,
  } = useForm<UserFormData>({
    resolver: yupResolver(controlledSchema),
    mode: 'onChange',
  });

  const password = watch('password');

  const onSubmit = async (data: UserFormData) => {
    try {
      const userData: UserData = {
        name: data.name,
        age: data.age,
        email: data.email,
        password: data.password,
        gender: data.gender,
        picture: data.picture[0],
        country: data.country,
      };

      console.log('Form data:', userData);
      addUser(userData);
      onClose();
    } catch (error) {
      console.error('Error submitting form:', error);
      setError('root', {
        message: 'Failed to submit form. Please try again.',
      });
    }
  };

  const onError = (errors: FieldErrors<UserFormData>) => {
    console.log('Form errors:', errors);
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return 0;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[@$!%*?&]/.test(password)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(password || '');

  return (
    <>
      <h2>React Hook Form</h2>
      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        className={styles.form}
        autoComplete="on"
      >
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Name
          </label>
          <input id="name" className={styles.input} {...register('name')} />
          {errors.name && (
            <div className={styles.error}>{errors.name.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="age" className={styles.label}>
            Age
          </label>
          <input
            id="age"
            type="number"
            className={styles.input}
            {...register('age', { valueAsNumber: true })}
          />
          {errors.age && (
            <div className={styles.error}>{errors.age.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            id="email"
            type="email"
            className={styles.input}
            {...register('email')}
          />
          {errors.email && (
            <div className={styles.error}>{errors.email.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <input
            id="password"
            type="password"
            className={styles.input}
            {...register('password')}
          />
          {errors.password && (
            <div className={styles.error}>{errors.password.message}</div>
          )}

          {password && (
            <div className={styles.passwordStrength}>
              <div className={styles.strengthBar}>
                <div
                  style={{ width: `${(passwordStrength / 5) * 100}%` }}
                ></div>
              </div>
              <span>Strength: {passwordStrength}/5</span>
            </div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="confirmPassword" className={styles.label}>
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className={styles.input}
            {...register('confirmPassword')}
          />
          {errors.confirmPassword && (
            <div className={styles.error}>{errors.confirmPassword.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <fieldset>
            <legend className={styles.label}>Gender</legend>
            <div className={styles.radioGroup}>
              <label>
                <input type="radio" value="male" {...register('gender')} />
                Male
              </label>
              <label>
                <input type="radio" value="female" {...register('gender')} />
                Female
              </label>
            </div>
          </fieldset>
          {errors.gender && (
            <div className={styles.error}>{errors.gender.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="country" className={styles.label}>
            Country
          </label>
          <select
            id="country"
            className={styles.select}
            {...register('country')}
          >
            <option value="">Select country</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
          {errors.country && (
            <div className={styles.error}>{errors.country.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="picture" className={styles.label}>
            Profile Picture
          </label>
          <input
            id="picture"
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            className={styles.fileInput}
            {...register('picture')}
          />
          {errors.picture && (
            <div className={styles.error}>{errors.picture.message}</div>
          )}
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" {...register('acceptTerms')} />I accept Terms
            and Conditions
          </label>
          {errors.acceptTerms && (
            <div className={styles.error}>{errors.acceptTerms.message}</div>
          )}
        </div>

        <button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>

        {errors.root && (
          <div className={styles.rootError}>{errors.root.message}</div>
        )}
      </form>
    </>
  );
};
