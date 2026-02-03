import { Routes, Route } from 'react-router-dom';
import PlanningDashboard from './PlanningDashboard';
import Checklist from './Checklist';
import Budget from './Budget';
import GuestList from './GuestList';
import InvitationPreview from './InvitationPreview';
import PlanningLayout from './PlanningLayout';
import PortalSettings from './PortalSettings';
import TimelineManager from './TimelineManager';
import PhotoManager from './PhotoManager';
import PlannerProfile from './PlannerProfile';
import PlannerInquiries from './PlannerInquiries';

export default function Planning() {
  return (
    <Routes>
      <Route element={<PlanningLayout />}>
        <Route path="/" element={<PlanningDashboard />} />
        <Route path="checklist" element={<Checklist />} />
        <Route path="budget" element={<Budget />} />
        <Route path="guests" element={<GuestList />} />
        <Route path="invitation" element={<InvitationPreview />} />
        <Route path="portal-settings" element={<PortalSettings />} />
        <Route path="timeline" element={<TimelineManager />} />
        <Route path="photos" element={<PhotoManager />} />
        <Route path="profile" element={<PlannerProfile />} />
        <Route path="inquiries" element={<PlannerInquiries />} />
      </Route>
    </Routes>
  );
}
