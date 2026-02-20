import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/Landing';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import SuperSignup from './pages/Auth/SuperSignup';
import DashboardLayout from './components/layout/DashboardLayout';
import TenantOverview from './pages/Tenant/Overview';
import Inventory from './pages/Tenant/Inventory';
import Alerts from './pages/Tenant/Alerts';
import Subscription from './pages/Tenant/Subscription';
import SuperAdminOverview from './pages/SuperAdmin/Overview';
import SuperAdminTenants from './pages/SuperAdmin/Tenants';

// Later we'll wrap components with Auth Guards and Supabase provider.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/super-admin-setup" element={<SuperSignup />} />

        {/* Super Admin Routes */}
        <Route path="/super-admin" element={<DashboardLayout role="super_admin" />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<SuperAdminOverview />} />
          <Route path="tenants" element={<SuperAdminTenants />} />
        </Route>

        {/* Tenant Routes */}
        <Route path="/dashboard" element={<DashboardLayout role="tenant" />}>
          <Route index element={<Navigate to="overview" replace />} />
          <Route path="overview" element={<TenantOverview />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="subscription" element={<Subscription />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
