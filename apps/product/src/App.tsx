import { Route, Routes } from 'react-router-dom';
import { NotFoundState } from './components/NotFoundState';
import { ProductDetail } from './pages/ProductDetail';
import { ProductList } from './pages/ProductList';

// Relative routes: the router above (shell or standalone) mounts this at /product/*.
export default function App() {
  return (
    <Routes>
      <Route index element={<ProductList />} />
      <Route path=":id" element={<ProductDetail />} />
      <Route path="*" element={<NotFoundState />} />
    </Routes>
  );
}
