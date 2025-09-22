import { Routes, Route } from "react-router-dom";
import PortalLayout from "./PortalLayout";
import Gallery from "./Gallery";
import Timeline from "./Timeline";
import Uploads from "./Uploads";
import WeddingPortalLogin from "./WeddingPortalLogin";
// import WeddingAlbum from "./WeddingAlbum";
import GuestExperience from "./GuestExperience";

export default function Portal() {
  return (
    <Routes>
      <Route path="/" element={<WeddingPortalLogin />}>
        <Route element={<PortalLayout />}>
          <Route index element={<GuestExperience />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="guest-home" element={<GuestExperience />} />
          <Route path="timeline" element={<Timeline />} />
          <Route path="uploads" element={<Uploads />} />
          {/* <Route path="album" element={<WeddingAlbum />} /> */}
        </Route>
      </Route>
    </Routes>
  );
}
