import { uncontrolledSchema, controlledSchema } from './validationSchema';

export interface ValidateFormDataOptions {
  schemaType: 'uncontrolled' | 'controlled';
}

export const validateFormData = async (
  formData: FormData,
  options: ValidateFormDataOptions
) => {
  const formObject: Record<string, string | boolean | File> = {};

  const schema =
    options.schemaType === 'uncontrolled'
      ? uncontrolledSchema
      : controlledSchema;

  for (const [key, value] of formData.entries()) {
    formObject[key] = value;
  }

  if (formData.has('acceptTerms')) {
    formObject.acceptTerms = formData.get('acceptTerms') === 'on';
  }

  try {
    const validatedData = await schema.validate(formObject, {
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
