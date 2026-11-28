import { cn } from '../utils/cn';

export interface RatingProps {
  value: number;
  className?: string;
}

export function Rating({ value, className }: RatingProps) {
  return (
    <span
      role="img"
      aria-label={`Rated ${value.toFixed(1)} out of 5`}
      className={cn('inline-flex items-center gap-1 text-sm text-slate-600', className)}
    >
      <span aria-hidden="true" className="text-amber-500">
        ★
      </span>
      <span aria-hidden="true">{value.toFixed(1)}</span>
    </span>
  );
}
