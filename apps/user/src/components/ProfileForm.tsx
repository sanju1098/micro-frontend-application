import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Button, Card, Input, type User } from '@store/shared';
import { toUser, validateProfile, type ProfileErrors, type ProfileValues } from '../validate';

export interface ProfileFormProps {
  initial: User | null;
  /** Returns true if the profile was saved. */
  onSave: (user: User) => boolean;
  /** Left out on first-time setup, when there is nothing to go back to. */
  onCancel?: () => void;
}

export function ProfileForm({ initial, onSave, onCancel }: ProfileFormProps) {
  const [values, setValues] = useState<ProfileValues>({
    name: initial?.name ?? '',
    email: initial?.email ?? '',
    phone: initial?.phone ?? '',
    address: initial?.address ?? '',
  });
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [saveFailed, setSaveFailed] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const update = (field: keyof ProfileValues) => (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateProfile(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const first = found.name ? nameRef : found.email ? emailRef : phoneRef;
      first.current?.focus();
      return;
    }

    setSaveFailed(!onSave(toUser(values)));
  };

  return (
    <Card className="p-5 sm:p-6">
      <form noValidate onSubmit={handleSubmit} className="space-y-4">
        <Input
          ref={nameRef}
          label="Name"
          autoComplete="name"
          required
          value={values.name}
          onChange={update('name')}
          error={errors.name}
        />
        <Input
          ref={emailRef}
          label="Email"
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={update('email')}
          error={errors.email}
        />
        <Input
          ref={phoneRef}
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update('phone')}
          error={errors.phone}
        />
        <Input
          label="Address (optional)"
          autoComplete="street-address"
          value={values.address}
          onChange={update('address')}
        />

        {saveFailed && (
          <p role="alert" className="text-sm text-red-600">
            We couldn&lsquo;t save your profile. Please try again.
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          <Button type="submit">Save profile</Button>
          {onCancel && (
            <Button variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
}
