import { Routes, Route } from "react-router-dom";
import PortalLayout from "./PortalLayout";
import Gallery from "./Gallery";
import Timeline from "./Timeline";
import Uploads from "./Uploads";
import WeddingPortalLogin from "./WeddingPortalLogin";
// import WeddingAlbum from "./WeddingAlbum";
import GuestExperience from "./GuestExperience";
import GuestProtectedRoute from "../../components/GuestProtectedRoute";

export default function Portal() {
  return (
    <Routes>
      <Route path="/" element={<WeddingPortalLogin />}>
        <Route element={<PortalLayout />}>
          <Route index element={<GuestExperience />} />
          <Route
            path="gallery"
            element={
              <GuestProtectedRoute
                requiredSetting="allowPhotoViewing"
                requiredPermission="photos.view"
              >
                <Gallery />
              </GuestProtectedRoute>
            }
          />
          <Route path="guest-home" element={<GuestExperience />} />
          <Route
            path="timeline"
            element={
              <GuestProtectedRoute
                requiredSetting="allowTimelineViewing"
                requiredPermission="timeline.read"
              >
                <Timeline />
              </GuestProtectedRoute>
            }
          />
          <Route
            path="uploads"
            element={
              <GuestProtectedRoute
                requiredSetting="allowPhotoUploads"
                requiredPermission="photos.upload"
              >
                <Uploads />
              </GuestProtectedRoute>
            }
          />
          {/* <Route path="album" element={<WeddingAlbum />} /> */}
        </Route>
      </Route>
    </Routes>
  );
}
