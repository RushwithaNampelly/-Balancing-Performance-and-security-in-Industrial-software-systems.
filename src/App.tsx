import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
// ❌ import Register from "./pages/Register";  // REMOVE public register

import AdminDashboard from "./pages/AdminDashboard";
import OperatorDashboard from "./pages/OperatorDashboard";
import AdminMonitoring from "./pages/AdminMonitoring";
import AdminSettings from "./pages/AdminSettings";
import Profile from "./pages/Profile";
import AuthCheck from "./components/AuthCheck";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import OAuthSuccess from "./pages/OAuthSuccess";
import OperatorProfile from "./pages/OperatorProfile";

// ✅ reuse Register as Create User
import Register from "./pages/Register";

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/oauth-success" element={<OAuthSuccess />} />

      {/* AUTH CHECK */}
      <Route path="/" element={<AuthCheck />} />

      {/* ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/monitoring"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminMonitoring />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <AdminSettings />
          </ProtectedRoute>
        }
      />

      {/* ✅ CREATE USER (ADMIN ONLY) */}
      <Route
        path="/admin/create-user"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <Register />
          </ProtectedRoute>
        }
      />

      {/* OPERATOR ROUTES */}
      <Route
        path="/operator"
        element={
          <ProtectedRoute allowedRole="OPERATOR">
            <OperatorDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/operator/profile"
        element={
          <ProtectedRoute allowedRole="OPERATOR">
            <OperatorProfile />
          </ProtectedRoute>
        }
      />

      {/* PROFILE */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRole="ADMIN">
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
