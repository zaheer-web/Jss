import { Outlet } from "react-router-dom";
import Topbar from "./Topbar.jsx";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import BackToTop from "./BackToTop.jsx";
import FloatingActions from "./FloatingActions.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <ScrollToTop />
      <ScrollProgress />
      <Topbar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
      <FloatingActions />
    </div>
  );
}