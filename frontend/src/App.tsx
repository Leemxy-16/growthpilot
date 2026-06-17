import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { PublicLayout } from "./components/PublicLayout";
import { Login, Register } from "./pages/Auth";
import { Dashboard } from "./pages/Dashboard";
import { Home } from "./pages/Home";
import { ModulePage } from "./pages/AppModules";
import { Onboarding } from "./pages/Onboarding";
import { Pricing } from "./pages/Pricing";
import { StaticPage } from "./pages/StaticPage";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<StaticPage title="About GrowthPilot AI" />} />
        <Route path="contact" element={<StaticPage title="Contact" />} />
        <Route path="terms" element={<StaticPage title="Terms" />} />
        <Route path="privacy" element={<StaticPage title="Privacy" />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="/onboarding" element={<Onboarding />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="content" element={<ModulePage type="content" />} />
        <Route path="website-builder" element={<ModulePage type="website" />} />
        <Route path="leads" element={<ModulePage type="leads" />} />
        <Route path="assistant" element={<ModulePage type="assistant" />} />
        <Route path="analytics" element={<ModulePage type="analytics" />} />
        <Route path="invoices" element={<ModulePage type="invoices" />} />
        <Route path="billing" element={<ModulePage type="billing" />} />
        <Route path="settings" element={<ModulePage type="settings" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
