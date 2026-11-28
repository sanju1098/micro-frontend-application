import type { User } from '@store/shared';

export interface ProfileValues {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type ProfileErrors = Partial<Record<keyof ProfileValues, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s\-()]{7,20}$/;

export function validateProfile(values: ProfileValues): ProfileErrors {
  const errors: ProfileErrors = {};
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!values.name.trim()) errors.name = 'Enter your name.';

  if (!email) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(email)) errors.email = 'Enter a valid email address, like you@example.com.';

  if (phone && !PHONE.test(phone)) errors.phone = 'Enter a valid phone number.';

  return errors;
}

/** Trims everything and leaves out optional fields that are empty. */
export function toUser(values: ProfileValues): User {
  const phone = values.phone.trim();
  const address = values.address.trim();

  return {
    name: values.name.trim(),
    email: values.email.trim(),
    ...(phone ? { phone } : {}),
    ...(address ? { address } : {}),
  };
}
