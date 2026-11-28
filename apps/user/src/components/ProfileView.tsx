import { Button, Card, getInitials, type User } from '@store/shared';

export interface ProfileViewProps {
  user: User;
  onEdit: () => void;
}

export function ProfileView({ user, onEdit }: ProfileViewProps) {
  const fields = [
    { label: 'Email', value: user.email },
    { label: 'Phone', value: user.phone },
    { label: 'Address', value: user.address },
  ];

  return (
    <Card className="space-y-6 p-5 sm:p-6">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <div
          aria-hidden="true"
          className="from-brand-100 text-brand-700 flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br to-sky-100 text-lg font-bold"
        >
          {getInitials(user.name)}
        </div>
        <h2 className="min-w-0 flex-1 truncate text-xl font-semibold">{user.name}</h2>
        <Button variant="secondary" onClick={onEdit}>
          Edit
        </Button>
      </div>

      <dl className="divide-y divide-slate-200 text-sm">
        {fields.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-4">
            <dt className="w-24 shrink-0 text-slate-600">{label}</dt>
            <dd className={value ? 'wrap-break-word' : 'text-slate-400'}>
              {value || 'Not provided'}
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
