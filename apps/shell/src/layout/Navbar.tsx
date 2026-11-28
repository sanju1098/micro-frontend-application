import { Link, useLocation } from 'react-router-dom';
import { BRAND, ROUTES, cn, getInitials } from '@store/shared';
import { useCartCount } from '../hooks/useCartCount';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { BagIcon, CartIcon, UserIcon } from './icons';
import { isActive } from './isActive';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600';

const action = (active: boolean) =>
  cn(
    'relative inline-flex h-10 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors',
    focusRing,
    active ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100',
  );

export function Navbar() {
  const { pathname } = useLocation();
  const cartCount = useCartCount();
  const user = useCurrentUser();

  const name = user?.name.trim() || 'Guest';
  const cartActive = isActive(pathname, [ROUTES.cart]);
  const userActive = isActive(pathname, [ROUTES.user]);

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-4">
        <Link
          to={ROUTES.home}
          aria-label={`${BRAND.name} home`}
          className={cn('flex items-center gap-2 rounded-lg', focusRing)}
        >
          <span
            aria-hidden="true"
            className="bg-brand-600 flex size-8 items-center justify-center rounded-lg text-white"
          >
            <BagIcon width={18} height={18} />
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">{BRAND.name}</span>
        </Link>

        <nav aria-label="Account" className="flex items-center gap-1">
          <Link
            to={ROUTES.cart}
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            aria-current={cartActive ? 'page' : undefined}
            className={cn(action(cartActive), 'w-10')}
          >
            <CartIcon />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="bg-brand-600 absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-semibold text-white ring-2 ring-white"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          <Link
            to={ROUTES.user}
            aria-label={`Profile, ${name}`}
            aria-current={userActive ? 'page' : undefined}
            className={cn(action(userActive), 'px-1.5 sm:pr-3')}
          >
            <span
              aria-hidden="true"
              className={cn(
                'flex size-7 items-center justify-center rounded-full text-xs font-semibold',
                user ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500',
              )}
            >
              {user ? getInitials(name) : <UserIcon width={16} height={16} />}
            </span>
            <span className="hidden max-w-32 truncate sm:inline">{name}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
