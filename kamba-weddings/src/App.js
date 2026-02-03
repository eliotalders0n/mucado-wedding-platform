import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { Box } from "@chakra-ui/react";

import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";

import Home from "./pages/Home";
import Planning from "./pages/Planning";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import Portal from "./pages/Portal";
import PublicInvitation from "./pages/PublicInvitation";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Projection from "./pages/Projection";
import ProjectionGuide from "./pages/ProjectionGuide";
import PlannerDirectory from "./pages/Planners";
import PlannerPublicProfile from "./pages/Planners/PlannerPublicProfile";

// Error Pages
import { Unauthorized, Forbidden, NotFound } from "./pages/Error";
import MaintenanceMode from "./pages/Error/MaintenanceMode";

import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { WeddingProvider } from "./contexts/WeddingContext";
import { GuestAuthProvider } from "./contexts/GuestAuthContext";
import { RBACProvider } from "./contexts/RBACContext";
import { OnboardingProvider } from "./components/Onboarding";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminProtectedRoute from "./components/AdminProtectedRoute";
import PermissionProtectedRoute from "./components/PermissionProtectedRoute";
import AdminRoutes from "./pages/Admin";

function AppContent() {
  const { currentUser } = useAuth();
  const location = useLocation();

  const isPlanningPage = location.pathname.startsWith("/planning");
  const isPortalPage = location.pathname.startsWith("/portal");
  const isInvitationPage = location.pathname.startsWith("/invitation");
  const isProjectionPage = location.pathname.startsWith("/projection");
  const isAdminPage = location.pathname.startsWith("/admin");
  const showNav =
    (!currentUser || !isPlanningPage) &&
    !isPortalPage &&
    !isInvitationPage &&
    !isProjectionPage &&
    !isAdminPage;

  return (
    <Box minHeight="100vh" display="flex" flexDirection="column">
      {showNav && <Header />}
      <Box flex="1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route
            path="/invitation/:invitationId"
            element={<PublicInvitation />}
          />
          <Route path="/projection" element={<Projection />} />
          <Route path="/projection-guide" element={<ProjectionGuide />} />

          {/* Planner Directory - Public */}
          <Route path="/planners" element={<PlannerDirectory />} />
          <Route path="/planners/:plannerId" element={<PlannerPublicProfile />} />

          {/* Protected Routes - Require Authentication */}
          <Route
            path="/planning/*"
            element={
              <ProtectedRoute>
                <Planning />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes - Require Admin/SuperAdmin Role */}
          <Route
            path="/admin/*"
            element={
              <AdminProtectedRoute>
                <AdminRoutes />
              </AdminProtectedRoute>
            }
          />

          {/* Guest Portal - Public with optional authentication */}
          <Route path="/portal/:weddingId/*" element={<Portal />} />

          {/* Maintenance Mode Page */}
          <Route path="/maintenance" element={<MaintenanceMode />} />

          {/* Error Pages */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="/forbidden" element={<Forbidden />} />

          {/* 404 - Catch all unmatched routes */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      {showNav && <Footer />}
    </Box>
  );
}

function App() {
  return (
    <AuthProvider>
      <RBACProvider>
        <OnboardingProvider>
          <WeddingProvider>
            <GuestAuthProvider>
              <Router>
                <AppContent />
              </Router>
            </GuestAuthProvider>
          </WeddingProvider>
        </OnboardingProvider>
      </RBACProvider>
    </AuthProvider>
  );
}

export default App;
