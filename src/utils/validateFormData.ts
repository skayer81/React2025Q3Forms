import { validationSchema } from './validationSchema';

export const validateFormData = async (formData: FormData) => {
  const formObject: Record<string, string | boolean | File> = {};

  for (const [key, value] of formData.entries()) {
    formObject[key] = value;
  }

  if (formData.has('acceptTerms')) {
    formObject.acceptTerms = formData.get('acceptTerms') === 'on';
  }

  try {
    const validatedData = await validationSchema.validate(formObject, {
      abortEarly: false,
    });

    return { isValid: true, data: validatedData, errors: null };
  } catch (validationErrors) {
    const error = validationErrors as {
      inner?: Array<{ path?: string; message?: string }>;
    };

    const errors: Record<string, string> = {};

    if (error.inner) {
      error.inner.forEach((err) => {
        if (err.path && err.message) {
          errors[err.path] = err.message;
        }
      });
    }

    return { isValid: false, data: null, errors };
  }
};
