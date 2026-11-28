import { useState } from 'react';
import { EVENTS, getUser, useEvent, type User } from '@store/shared';

export function useCurrentUser(): User | null {
  const [user, setUser] = useState<User | null>(getUser);

  useEvent(EVENTS.USER_UPDATED, ({ user: next }) => setUser(next));

  return user;
}
