import * as yup from 'yup';

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;

const baseSchema = yup.object({
  name: yup
    .string()
    .required('Name is required')
    .test(
      'first-letter-uppercase',
      'First letter must be uppercased',
      (value) =>
        value && value.length > 0 ? value[0] === value[0].toUpperCase() : false
    )
    .min(2, 'Name must be at least 2 characters'),

  age: yup
    .number()
    .typeError('Age must be a number')
    .required('Age is required')
    .positive('Age must be a positive number')
    .integer('Age must be an integer')
    .min(1, 'Age must be at least 1')
    .max(120, 'Age must be realistic'),

  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),

  password: yup
    .string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
    .matches(
      passwordRegex,
      'Password must contain at least 1 number, 1 uppercase, 1 lowercase and 1 special character'
    ),

  confirmPassword: yup
    .string()
    .required('Please confirm your password')
    .oneOf([yup.ref('password')], 'Passwords must match'),

  gender: yup
    .string()
    .required('Please select your gender')
    .oneOf(['male', 'female'], 'Please select a valid gender option'),

  country: yup
    .string()
    .required('Please select your country')
    .min(1, 'Please select your country'),

  acceptTerms: yup
    .boolean()
    .required('You must accept the Terms and Conditions')
    .oneOf([true], 'You must accept the Terms and Conditions'),
});

const fileValidation = yup
  .mixed()
  .required('Profile picture is required')
  .test('file-required', 'Profile picture is required', (value) => {
    return value !== null && value !== undefined;
  })
  .test('file-type', 'Only JPEG and PNG images are allowed', (value) => {
    if (!value) return false;
    return (
      value instanceof File &&
      ['image/jpeg', 'image/png', 'image/jpg'].includes(value.type)
    );
  })
  .test('file-size', 'File size must be less than 2MB', (value) => {
    return value instanceof File && value.size <= 2 * 1024 * 1024;
  });

const fileListValidation = yup
  .mixed<FileList>()
  .required('Profile picture is required')
  .test('filelist-required', 'Profile picture is required', (value) => {
    return value && value.length > 0;
  })
  .test('filelist-type', 'Only JPEG and PNG images are allowed', (value) => {
    return (
      value &&
      value.length > 0 &&
      ['image/jpeg', 'image/png', 'image/jpg'].includes(value[0]?.type)
    );
  })
  .test('filelist-size', 'File size must be less than 2MB', (value) => {
    return value && value.length > 0 && value[0]?.size <= 2 * 1024 * 1024;
  });

export const uncontrolledSchema = baseSchema.shape({
  picture: fileValidation,
});

export const controlledSchema = baseSchema.shape({
  picture: fileListValidation,
});
