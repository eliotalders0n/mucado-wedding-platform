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

import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { WeddingProvider } from "./contexts/WeddingContext";
import { GuestAuthProvider } from "./contexts/GuestAuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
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
          <Route
            path="/planning/*"
            element={
              <ProtectedRoute>
                <Planning />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminRoutes />
              </ProtectedRoute>
            }
          />
          <Route path="/portal/:weddingId/*" element={<Portal />} />
        </Routes>
      </Box>
      {showNav && <Footer />}
    </Box>
  );
}

function App() {
  return (
    <AuthProvider>
      <WeddingProvider>
        <GuestAuthProvider>
          <Router>
            <AppContent />
          </Router>
        </GuestAuthProvider>
      </WeddingProvider>
    </AuthProvider>
  );
}

export default App;
