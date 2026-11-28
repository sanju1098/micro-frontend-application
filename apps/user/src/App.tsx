import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import { UserPage } from './pages/UserPage';

export default function App() {
  return (
    <Routes>
      <Route index element={<UserPage />} />
      <Route path="*" element={<Navigate to={ROUTES.user} replace />} />
    </Routes>
  );
}
