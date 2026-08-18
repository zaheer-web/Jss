import { useEffect, useState } from "react";
import { RefreshCw, Search, Inbox, Phone, Mail, Building2, Calendar } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "https://jiyalal-backend.onrender.com";

export default function ContactEnquiries() {
  const [adminKey, setAdminKey] = useState(sessionStorage.getItem("jss_admin_key") || "");
  const [keyInput, setKeyInput] = useState("");
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    document.title = "Contact Enquiries — JSS Admin";
  }, []);

  useEffect(() => {
    if (adminKey) fetchContacts(adminKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminKey]);

  const fetchContacts = async (key) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        headers: { "x-admin-key": key },
      });
      const result = await res.json();

      if (res.status === 401) {
        sessionStorage.removeItem("jss_admin_key");
        setAdminKey("");
        throw new Error("Invalid admin key.");
      }
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load contacts.");
      }

      setContacts(result.contacts);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Could not reach the server. Is the backend running?"
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!keyInput.trim()) return;
    sessionStorage.setItem("jss_admin_key", keyInput.trim());
    setAdminKey(keyInput.trim());
  };

  // --- Login gate (same as Dashboard, in case someone lands here directly) ---
  if (!adminKey) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl"
        >
          <h1 className="text-xl font-extrabold text-navy">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your admin key to view contact enquiries.</p>
          <input
            type="password"
            autoFocus
            placeholder="Admin key"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            className="mt-6 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
          {error && <p className="mt-3 text-sm font-medium text-red-600">{error}</p>}
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-navy py-3 text-sm font-semibold text-[#C7A05C]"
          >
            View Dashboard
          </button>
        </form>
      </div>
    );
  }

  // --- Filtering ---
  const filtered = contacts.filter((c) => {
    const matchesSearch =
      !search ||
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.phone?.includes(search) ||
      c.company?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-navy">Contact Enquiries</h1>
          <p className="text-sm text-slate-500">{contacts.length} total submissions</p>
        </div>
        <button
          onClick={() => fetchContacts(adminKey)}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-[#C7A05C] disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {/* Search + Filter */}
      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            placeholder="Search by name, email, phone, company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy focus:border-[#C7A05C] focus:outline-none"
        >
          <option value="all">All statuses</option>
          <option value="new">New</option>
          <option value="contacted">Contacted</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
      )}

      {/* Table (desktop) / Cards (mobile) */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
        {loading && contacts.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">Loading enquiries…</div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-2 p-12 text-center">
            <Inbox size={32} className="text-slate-300" />
            <p className="text-sm text-slate-400">
              {contacts.length === 0 ? "No contact enquiries yet." : "No results match your search."}
            </p>
          </div>
        ) : (
          <>
            {/* Table view — sm and up */}
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Contact</th>
                    <th className="px-5 py-3">Company</th>
                    <th className="px-5 py-3">Subject</th>
                    <th className="px-5 py-3">Message</th>
                    <th className="px-5 py-3">Submitted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((c) => (
                    <tr key={c._id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="font-semibold text-navy">{c.name}</div>
                        <div className="mt-1 flex flex-col gap-0.5 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <Mail size={11} /> {c.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone size={11} /> {c.phone}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">{c.company || "-"}</td>
                      <td className="px-5 py-4 text-slate-600">{c.subject}</td>
                      <td className="px-5 py-4 max-w-xs truncate text-slate-600" title={c.message}>
                        {c.message}
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Calendar size={11} />
                          {new Date(c.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Card view — mobile only */}
            <div className="divide-y divide-slate-100 sm:hidden">
              {filtered.map((c) => (
                <div key={c._id} className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-navy">{c.name}</p>
                      <p className="text-xs text-slate-500">{c.subject}</p>
                    </div>
                    <span className="flex items-center gap-1 whitespace-nowrap text-[11px] text-slate-400">
                      <Calendar size={10} />
                      {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-slate-500">
                    <p className="flex items-center gap-1"><Mail size={11} /> {c.email}</p>
                    <p className="flex items-center gap-1"><Phone size={11} /> {c.phone}</p>
                    {c.company && (
                      <p className="flex items-center gap-1"><Building2 size={11} /> {c.company}</p>
                    )}
                  </div>
                  <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">{c.message}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}