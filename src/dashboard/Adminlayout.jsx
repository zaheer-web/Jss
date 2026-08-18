import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import AdminSidebar, { NAV_ITEMS } from "./AdminSidebar.jsx";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem("jss_admin_key");
    navigate("/admin");
    // Force a reload so the login gate re-checks sessionStorage cleanly
    window.location.reload();
  };

  const currentLabel =
    NAV_ITEMS.find((i) => i.path === window.location.pathname)?.label || "Dashboard";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Content column — sits to the right of the sidebar on desktop */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile topbar */}
        <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-navy"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <span className="text-sm font-extrabold text-navy">{currentLabel}</span>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}