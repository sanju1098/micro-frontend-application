import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import { CartPage } from './pages/CartPage';

export default function App() {
  return (
    <Routes>
      <Route index element={<CartPage />} />
      <Route path="*" element={<Navigate to={ROUTES.cart} replace />} />
    </Routes>
  );
}
