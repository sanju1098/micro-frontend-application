import { EVENTS, STORAGE_KEYS } from '../contract';
import type { User } from '../types';
import { emit } from './event-bus';
import { storage } from './storage';

export function getUser(): User | null {
  const user = storage.get<unknown>(STORAGE_KEYS.user, null);
  return user && typeof user === 'object' && typeof (user as User).name === 'string'
    ? (user as User)
    : null;
}

/** Saves the profile and emits user:updated. Returns null if it couldn't be saved. */
export function saveUser(user: User): User | null {
  if (!storage.set(STORAGE_KEYS.user, user)) return null;
  emit(EVENTS.USER_UPDATED, { user });
  return user;
}
