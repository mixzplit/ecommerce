import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
/* Admin Pages */
import DashboardLayout from "../components/layout/DashboardLayout";
import DashboardHome from "../features/dashboard/pages/DashboardHome";
import ProductListPageP from "../features/products/pages/ProductListPageP";
import CatalogListPage from '../features/catalogs/pages/CatalogListPage';
import ShopHomePage from "../shop/pages/ShopHomePage";
import ShopLayout from "../shop/layout/ShopLayout";

//shop
/* function ShopHome() {
  return <h1>Shop público</h1>;
} */

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirección inicial */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Layout persistente */}
        {/* Admin */}
        <Route path="/admin" element={<DashboardLayout />}>
          <Route index /* path="/dashboard" */ element={<DashboardHome />} />
          <Route path="products" element={<ProductListPageP />} />
          <Route path="catalogs" element={<CatalogListPage />} />
        </Route>

        {/* Shop */}
        <Route path="/shop" element={<ShopLayout />} >
          <Route index element={<ShopHomePage />} />
        </Route>

        {/* Ruta fallback */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
