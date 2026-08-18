import { NavLink } from "react-router-dom";
import { LayoutDashboard, Mail, LogOut, X } from "lucide-react";

// Add new sidebar items here as you build more admin pages.
// Each item just needs a label, path, and icon — nothing else
// in this file needs to change.
export const NAV_ITEMS = [
  { label: "Quote Requests", path: "/admin", icon: LayoutDashboard },
  { label: "Contact Enquiries", path: "/admin/contacts", icon: Mail },
];

export default function AdminSidebar({ open, onClose, onLogout }) {
  return (
    <>
      {/* Mobile overlay — click to close */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-navy text-white transition-transform duration-200 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between px-6 py-6">
          <div>
            <p className="text-lg font-extrabold tracking-tight">
              JSS <span className="text-[#C7A05C]">Admin</span>
            </p>
            <p className="mt-0.5 text-[11px] uppercase tracking-wide text-white/40">Control Panel</p>
          </div>
          <button onClick={onClose} className="text-white/60 hover:text-white lg:hidden" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#C7A05C] text-navy"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                <Icon size={17} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 px-3 py-4">
          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}