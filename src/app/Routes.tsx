import { BrowserRouter, Routes, Route } from "react-router";
import App from "./App";
import { ComingSoon } from "./pages/ComingSoon";
import { Login } from "./pages/Login";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/memberships"
          element={
            <ComingSoon eyebrow="Memberships" title="The Members Club" />
          }
        />
        <Route
          path="/events"
          element={<ComingSoon eyebrow="Events" title="Summer Programme" />}
        />
        <Route
          path="/kikis-white"
          element={<ComingSoon eyebrow="Kiki's White" title="Kiki's White" />}
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
