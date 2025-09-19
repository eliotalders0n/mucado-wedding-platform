import React from "react";
import { Routes, Route } from "react-router-dom";
import AdminLayout from "./AdminLayout";
import AdminDashboard from "./AdminDashboard";
import WeddingManagement from "./WeddingManagement";
import UserManagement from "./UserManagement";
import ContentReview from "./ContentReview";
import Analytics from "./Analytics";
import SystemSettings from "./SystemSettings";

const AdminRoutes = () => {
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/weddings" element={<WeddingManagement />} />
        <Route path="/users" element={<UserManagement />} />
        <Route path="/content" element={<ContentReview />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<SystemSettings />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminRoutes;
