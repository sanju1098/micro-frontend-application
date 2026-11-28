import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import { RemoteBoundary } from './components/RemoteBoundary';
import { Layout } from './layout/Layout';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';

// Created once at module level, never inside a component.
const ProductApp = lazy(() => import('product/App'));
const CartApp = lazy(() => import('cart/App'));
const OrdersApp = lazy(() => import('orders/App'));
const UserApp = lazy(() => import('user/App'));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to={ROUTES.home} replace />} />
        <Route path={ROUTES.home} element={<Home />} />

        <Route
          path={`${ROUTES.products}/*`}
          element={
            <RemoteBoundary name="Product">
              <ProductApp />
            </RemoteBoundary>
          }
        />
        <Route
          path={`${ROUTES.cart}/*`}
          element={
            <RemoteBoundary name="Cart">
              <CartApp />
            </RemoteBoundary>
          }
        />
        <Route
          path={`${ROUTES.orders}/*`}
          element={
            <RemoteBoundary name="Orders">
              <OrdersApp />
            </RemoteBoundary>
          }
        />
        <Route
          path={`${ROUTES.order}/*`}
          element={
            <RemoteBoundary name="Orders">
              <OrdersApp />
            </RemoteBoundary>
          }
        />
        <Route
          path={`${ROUTES.user}/*`}
          element={
            <RemoteBoundary name="User">
              <UserApp />
            </RemoteBoundary>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
