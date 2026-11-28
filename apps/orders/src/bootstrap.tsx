import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <main className="mx-auto max-w-7xl p-4 md:p-6">
        <Routes>
          <Route path={`${ROUTES.orders}/*`} element={<App />} />
          <Route path={`${ROUTES.order}/*`} element={<App />} />
          <Route path="*" element={<Navigate to={ROUTES.orders} replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  </StrictMode>,
);
