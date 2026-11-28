import { useRef, useState } from 'react';
import { saveUser, type User } from '@store/shared';
import { ProfileForm } from '../components/ProfileForm';
import { ProfileView } from '../components/ProfileView';
import { useUser } from '../hooks/useUser';

export function UserPage() {
  const user = useUser();
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // With no saved profile there is nothing to view, so go straight to the form.
  const showForm = editing || !user;

  const handleSave = (next: User): boolean => {
    if (saveUser(next) === null) return false;

    setEditing(false);
    setSaved(true);
    // The form is about to unmount, so move focus to the heading, which stays.
    headingRef.current?.focus();
    return true;
  };

  const handleCancel = () => {
    setEditing(false);
    headingRef.current?.focus();
  };

  return (
    <section aria-labelledby="user-heading" className="w-full space-y-6">
      <div>
        <h1
          id="user-heading"
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight outline-none"
        >
          Profile
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {!user
            ? 'Add your details to set up your profile.'
            : editing
              ? 'Update your details below.'
              : 'Your account details.'}
        </p>
      </div>

      {/* Always rendered, so screen readers announce the text when it appears. */}
      <p role="status" className="text-sm font-medium text-green-700">
        {saved && !showForm ? 'Profile saved.' : ''}
      </p>

      {showForm ? (
        <ProfileForm
          initial={user}
          onSave={handleSave}
          onCancel={user ? handleCancel : undefined}
        />
      ) : (
        <ProfileView
          user={user}
          onEdit={() => {
            setSaved(false);
            setEditing(true);
          }}
        />
      )}
    </section>
  );
}
