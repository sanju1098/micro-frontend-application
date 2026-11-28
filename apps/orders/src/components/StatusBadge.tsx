import { Badge, type BadgeProps, type OrderStatus } from '@store/shared';

const tones: Record<OrderStatus, NonNullable<BadgeProps['tone']>> = {
  placed: 'info',
  shipped: 'warning',
  delivered: 'success',
  cancelled: 'danger',
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge tone={tones[status]} className="capitalize">
      {status}
    </Badge>
  );
}
