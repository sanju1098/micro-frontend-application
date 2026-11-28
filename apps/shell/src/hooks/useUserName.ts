import { useState } from 'react';
import { EVENTS, STORAGE_KEYS, storage, useEvent, type User } from '@store/shared';

const DEFAULT_NAME = 'Guest';

export function useUserName(): string {
  const [name, setName] = useState(
    () => storage.get<User | null>(STORAGE_KEYS.user, null)?.name || DEFAULT_NAME,
  );

  useEvent(EVENTS.USER_UPDATED, ({ user }) => setName(user.name || DEFAULT_NAME));

  return name;
}
