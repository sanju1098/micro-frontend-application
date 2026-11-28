import { Button, Card, formatCurrency } from '@store/shared';

export interface OrderSummaryProps {
  count: number;
  total: number;
  onCheckout: () => void;
}

export function OrderSummary({ count, total, onCheckout }: OrderSummaryProps) {
  return (
    <Card className="space-y-4 lg:sticky lg:top-20">
      <h2 className="text-lg font-semibold">Order summary</h2>

      <dl className="space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-600">Items</dt>
          <dd>{count}</dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold">
          <dt>Total</dt>
          <dd>{formatCurrency(total)}</dd>
        </div>
      </dl>

      <Button size="lg" className="w-full" onClick={onCheckout}>
        Checkout
      </Button>
    </Card>
  );
}
