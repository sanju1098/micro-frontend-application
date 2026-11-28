import { Link, useLocation } from 'react-router-dom';
import { ROUTES, cn } from '@store/shared';
import { HomeIcon, OrdersIcon, ProductsIcon } from './icons';
import { isActive } from './isActive';

const links = [
  { to: ROUTES.home, label: 'Home', match: [ROUTES.home], Icon: HomeIcon },
  { to: ROUTES.products, label: 'Products', match: [ROUTES.products], Icon: ProductsIcon },
  { to: ROUTES.orders, label: 'Orders', match: [ROUTES.orders, ROUTES.order], Icon: OrdersIcon },
];

export function Sidebar() {
  const { pathname } = useLocation();

  return (
    // Always visible: a 64px icon rail on small screens, icons plus labels from md up.
    <aside className="sticky top-14 h-[calc(100dvh-3.5rem)] w-16 shrink-0 self-start overflow-y-auto border-r border-slate-200 bg-white p-2 md:w-56 md:p-3">
      <nav aria-label="Primary">
        <ul className="flex flex-col gap-1">
          {links.map(({ to, label, match, Icon }) => {
            const active = isActive(pathname, match);
            return (
              <li key={to}>
                <Link
                  to={to}
                  title={label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex h-10 items-center gap-3 rounded-lg text-sm font-medium md:justify-start md:px-3',
                    'focus-visible:outline-brand-600 fxocus-visible:outline-2 focus-visible:outline-offset-2',
                    active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100',
                  )}
                >
                  <Icon />
                  <span className="">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
