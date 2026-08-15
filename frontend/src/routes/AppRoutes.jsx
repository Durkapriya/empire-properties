import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/common/ProtectedRoute';
import Layout from '../pages/shared/Layout';

import Login from '../pages/auth/Login';
import ForgotPassword from '../pages/auth/ForgotPassword';

import PublicLayout from '../pages/public/PublicLayout';
import PublicHome from '../pages/public/PublicHome';
import PublicPropertyDetails from '../pages/public/PublicPropertyDetails';

import OwnerDashboard from '../pages/owner/OwnerDashboard';
import Settings from '../pages/owner/Settings';
import TeamLeaderDashboard from '../pages/teamLeader/TeamLeaderDashboard';
import SalesDashboard from '../pages/sales/SalesDashboard';

import PropertyList from '../pages/shared/PropertyList';
import PropertyDetails from '../pages/shared/PropertyDetails';
import AddEditProperty from '../pages/shared/AddEditProperty';
import LeadList from '../pages/shared/LeadList';
import LeadDetails from '../pages/shared/LeadDetails';
import AddLead from '../pages/shared/AddLead';
import EmployeeDirectory from '../pages/shared/EmployeeDirectory';
import EmployeeDetails from '../pages/shared/EmployeeDetails';
import DigitalVisitingCardPage from '../pages/shared/DigitalVisitingCardPage';
import Reports from '../pages/shared/Reports';
import Notifications from '../pages/shared/Notifications';
import Profile from '../pages/shared/Profile';

import { useAuth } from '../contexts/AuthContext';

// Renders the correct dashboard component for the logged-in user's role.
function RoleDashboard() {
  const { role } = useAuth();
  if (role === 'owner') return <OwnerDashboard />;
  if (role === 'teamLeader') return <TeamLeaderDashboard />;
  return <SalesDashboard />;
}

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public, no-login customer-facing site */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<PublicHome />} />
        <Route path="/listings/:id" element={<PublicPropertyDetails />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Staff app — requires login */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<RoleDashboard />} />

        <Route path="/properties" element={<PropertyList />} />
        <Route path="/properties/new" element={<ProtectedRoute roles={['owner', 'teamLeader', 'salesEmployee']}><AddEditProperty /></ProtectedRoute>} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/properties/:id/edit" element={<ProtectedRoute roles={['owner', 'teamLeader']}><AddEditProperty /></ProtectedRoute>} />

        <Route path="/leads" element={<LeadList />} />
        <Route path="/leads/new" element={<AddLead />} />
        <Route path="/leads/:id" element={<LeadDetails />} />

        <Route path="/employees" element={<EmployeeDirectory />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/visiting-card" element={<DigitalVisitingCardPage />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<ProtectedRoute roles={['owner']}><Settings /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
