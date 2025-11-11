import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import AdminDashboard from "./AdminDashboard";
import UserManagement from "./UserManagement";
import RoleManagement from "./RoleManagement";
import WeddingManagement from "./WeddingManagement";
import VendorManagement from "./VendorManagement";
import FinanceManagement from "./FinanceManagement";
import ContentReview from "./ContentReview";
import QRGuestManagement from "./QRGuestManagement";
import Analytics from "./Analytics";
import SystemSettings from "./SystemSettings";
import SeedVendors from "./SeedVendors";

const AdminRoutes = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/roles" element={<RoleManagement />} />
        <Route path="/weddings" element={<WeddingManagement />} />
        <Route path="/vendors" element={<VendorManagement />} />
        <Route path="/vendors/seed" element={<SeedVendors />} />
        <Route path="/finance" element={<FinanceManagement />} />
        <Route path="/content" element={<ContentReview />} />
        <Route path="/qr" element={<QRGuestManagement />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<SystemSettings />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminRoutes;
