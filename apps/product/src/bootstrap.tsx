import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@store/shared';
import App from './App';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');

// Standalone mode mounts the app at the same path the shell uses (/product/*),
// so links built from ROUTES behave identically in both modes.
createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <main className="mx-auto max-w-7xl p-4 md:p-6">
        <Routes>
          <Route path={`${ROUTES.products}/*`} element={<App />} />
          <Route path="*" element={<Navigate to={ROUTES.products} replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  </StrictMode>,
);
