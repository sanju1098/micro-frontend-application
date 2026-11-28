import type { EventPayloads } from '../types';

export function emit<K extends keyof EventPayloads>(name: K, detail: EventPayloads[K]): void {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function on<K extends keyof EventPayloads>(
  name: K,
  handler: (detail: EventPayloads[K]) => void,
): () => void {
  const listener = (e: Event) => handler((e as CustomEvent<EventPayloads[K]>).detail);
  window.addEventListener(name, listener);
  return () => window.removeEventListener(name, listener);
}
