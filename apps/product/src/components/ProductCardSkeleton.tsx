import { Card } from '@store/shared';

export function ProductCardSkeleton() {
  return (
    <Card padded={false} aria-hidden="true" className="flex-1 animate-pulse overflow-hidden">
      <div className="aspect-square bg-slate-200" />
      <div className="space-y-3 p-4">
        <div className="h-4 w-1/3 rounded bg-slate-200" />
        <div className="h-5 w-4/5 rounded bg-slate-200" />
        <div className="h-8 w-full rounded bg-slate-200" />
      </div>
    </Card>
  );
}
