import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import { OrderDetail } from './pages/OrderDetail';
import { OrderList } from './pages/OrderList';

// Mounted at /orders/* and /order/*, so these relative routes work under either prefix.
export default function App() {
  return (
    <Routes>
      <Route index element={<OrderList />} />
      <Route path=":id" element={<OrderDetail />} />
      <Route path="*" element={<Navigate to={ROUTES.orders} replace />} />
    </Routes>
  );
}
