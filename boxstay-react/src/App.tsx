import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Header from "@/shared/layout/Header";
import Footer from "@/shared/layout/Footer";
import LoginModal from "@/features/auth/LoginModal";
import useAuthStore from "@/shared/stores/useAuthStore";

export default function App() {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <div className="bs-app">
      <Header />
      <Outlet />
      <Footer />
      <LoginModal />
    </div>
  );
}
