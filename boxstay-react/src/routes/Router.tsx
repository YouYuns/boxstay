import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "@/App";
import HomePage from "@/pages/HomePage";
import SpaceDetailPage from "@/pages/SpaceDetailPage";
import HostNewSpacePage from "@/pages/HostNewSpacePage";
import MyTripsPage from "@/pages/MyTripsPage";
import HostDashboardPage from "@/pages/HostDashboardPage";

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="spaces/:id" element={<SpaceDetailPage />} />
          <Route path="host/new" element={<HostNewSpacePage />} />
          <Route path="host/dashboard" element={<HostDashboardPage />} />
          <Route path="trips" element={<MyTripsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
