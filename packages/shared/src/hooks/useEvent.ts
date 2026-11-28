import { useEffect, useRef } from 'react';
import { on } from '../utils/event-bus';
import type { EventPayloads } from '../types';

export function useEvent<K extends keyof EventPayloads>(
  name: K,
  handler: (detail: EventPayloads[K]) => void,
): void {
  const saved = useRef(handler);

  useEffect(() => {
    saved.current = handler;
  });

  useEffect(() => on(name, (detail) => saved.current(detail)), [name]);
}
