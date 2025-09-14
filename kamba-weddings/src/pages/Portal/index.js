import { Routes, Route } from "react-router-dom";
import PortalLayout from "./PortalLayout";
import Gallery from "./Gallery";
import Timeline from "./Timeline";
import Uploads from "./Uploads";
import WeddingPortalLogin from "./WeddingPortalLogin";
import { useGuestAuth } from "../../contexts/GuestAuthContext";
import WeddingAlbum from "./WeddingAlbum";
import GuestExperience from "./GuestExperience";

export default function Portal() {
  const { isAuthenticated } = useGuestAuth();

  if (!isAuthenticated) {
    return <WeddingPortalLogin />;
  }

  return (
    <Routes>
      <Route element={<PortalLayout />}>
        <Route index element={<GuestExperience />} />
        <Route path="/guest-home" element={<GuestExperience />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/uploads" element={<Uploads />} />
        <Route path="/album" element={<WeddingAlbum />} />
      </Route>
    </Routes>
  );
}
