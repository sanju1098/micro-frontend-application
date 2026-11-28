export const isActive = (pathname: string, bases: string[]): boolean =>
  bases.some((base) => pathname === base || pathname.startsWith(`${base}/`));
