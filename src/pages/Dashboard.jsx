import { useEffect, useState } from "react";
import { RefreshCw, Search, Inbox, Phone, Mail, Building2, Calendar, Trash2, CheckCircle } from "lucide-react";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_API_URL || "https://jiyalal-backend.onrender.com";

const TABS = [
  { key: "quotes", label: "Quote Requests", endpoint: "/api/quotes" },
  { key: "contacts", label: "Contact Enquiries", endpoint: "/api/contact" },
];

export default function Dashboard() {
  const [adminKey, setAdminKey] = useState(sessionStorage.getItem("jss_admin_key") || "");
  const [keyInput, setKeyInput] = useState("");
  const [activeTab, setActiveTab] = useState("quotes");

  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadedTabs, setLoadedTabs] = useState({ quotes: false, contacts: false });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    document.title = "Admin Dashboard — JSS";
  }, []);

  useEffect(() => {
    if (adminKey && !loadedTabs[activeTab]) {
      fetchTab(activeTab, adminKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adminKey, activeTab]);

  const fetchTab = async (tabKey, key) => {
    const tab = TABS.find((t) => t.key === tabKey);
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}${tab.endpoint}`, {
        headers: { "x-admin-key": key },
      });
      const result = await res.json();

      if (res.status === 401) {
        sessionStorage.removeItem("jss_admin_key");
        setAdminKey("");
        throw new Error("Invalid admin key.");
      }
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to load data.");
      }

      if (tabKey === "quotes") setQuotes(result.quotes);
      else setContacts(result.contacts);

      setLoadedTabs((prev) => ({ ...prev, [tabKey]: true }));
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

  const handleLogout = () => {
    sessionStorage.removeItem("jss_admin_key");
    setAdminKey("");
    setQuotes([]);
    setContacts([]);
    setLoadedTabs({ quotes: false, contacts: false });
    setKeyInput("");
  };

  const switchTab = (key) => {
    setActiveTab(key);
    setSearch("");
    setStatusFilter("all");
  };

  // --- DELETE with SweetAlert confirmation ---
  const handleDelete = async (id) => {
    const tab = TABS.find((t) => t.key === activeTab);

    const result = await Swal.fire({
      title: "Delete this entry?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#334155",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`${API_URL}${tab.endpoint}/${id}`, {
        method: "DELETE",
        headers: { "x-admin-key": adminKey },
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Delete failed.");
      }

      if (activeTab === "quotes") {
        setQuotes((prev) => prev.filter((q) => q._id !== id));
      } else {
        setContacts((prev) => prev.filter((c) => c._id !== id));
      }

      Swal.fire({
        title: "Deleted!",
        text: "The entry has been deleted successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.message || "Something went wrong.",
        icon: "error",
      });
    }
  };

  // --- MARK AS READ with SweetAlert success popup ---
  const handleMarkRead = async (id) => {
    const tab = TABS.find((t) => t.key === activeTab);

    try {
      const res = await fetch(`${API_URL}${tab.endpoint}/${id}/read`, {
        method: "PATCH",
        headers: { "x-admin-key": adminKey },
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Update failed.");
      }

      if (activeTab === "quotes") {
        setQuotes((prev) =>
          prev.map((q) => (q._id === id ? { ...q, status: "contacted" } : q))
        );
      } else {
        setContacts((prev) =>
          prev.map((c) => (c._id === id ? { ...c, status: "contacted" } : c))
        );
      }

      Swal.fire({
        title: "Marked as Read!",
        icon: "success",
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({
        title: "Error",
        text: err.message || "Something went wrong.",
        icon: "error",
      });
    }
  };

  // --- Login gate ---
  if (!adminKey) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl"
        >
          <h1 className="text-xl font-extrabold text-navy">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your admin key to continue.</p>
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

  const isQuotes = activeTab === "quotes";
  const rawData = isQuotes ? quotes : contacts;

  const filtered = rawData.filter((item) => {
    const matchesSearch =
      !search ||
      item.name?.toLowerCase().includes(search.toLowerCase()) ||
      item.email?.toLowerCase().includes(search.toLowerCase()) ||
      item.phone?.includes(search) ||
      (isQuotes ? item.business : item.company)?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-navy">Admin Dashboard</h1>
            <p className="text-sm text-slate-500">
              {isQuotes ? quotes.length : contacts.length} {isQuotes ? "quote requests" : "contact enquiries"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchTab(activeTab, adminKey)}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-navy hover:border-[#C7A05C] disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-500 hover:border-red-300 hover:text-red-500"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 border-b border-slate-200">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => switchTab(tab.key)}
              className={`relative px-4 py-2.5 text-sm font-semibold transition ${
                activeTab === tab.key ? "text-navy" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#C7A05C]" />
              )}
            </button>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="mb-6 flex flex-wrap gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder={`Search by name, email, phone, ${isQuotes ? "business" : "company"}...`}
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

        {/* Content */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {loading && rawData.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-400">Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 p-12 text-center">
              <Inbox size={32} className="text-slate-300" />
              <p className="text-sm text-slate-400">
                {rawData.length === 0
                  ? isQuotes
                    ? "No quote requests yet."
                    : "No contact enquiries yet."
                  : "No results match your search."}
              </p>
            </div>
          ) : isQuotes ? (
            <QuotesTable data={filtered} onDelete={handleDelete} onMarkRead={handleMarkRead} />
          ) : (
            <ContactsTable data={filtered} onDelete={handleDelete} onMarkRead={handleMarkRead} />
          )}
        </div>
      </div>
    </div>
  );
}

function ActionButtons({ id, status, onDelete, onMarkRead }) {
  return (
    <div className="flex items-center gap-2">
      {status !== "contacted" && status !== "closed" && (
        <button
          onClick={() => onMarkRead(id)}
          title="Mark as read"
          className="rounded-lg border border-slate-200 p-2 text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50"
        >
          <CheckCircle size={15} />
        </button>
      )}
      <button
        onClick={() => onDelete(id)}
        title="Delete"
        className="rounded-lg border border-slate-200 p-2 text-red-500 hover:border-red-300 hover:bg-red-50"
      >
        <Trash2 size={15} />
      </button>
    </div>
  );
}

function QuotesTable({ data, onDelete, onMarkRead }) {
  return (
    <>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Contact</th>
              <th className="px-5 py-3">Business</th>
              <th className="px-5 py-3">Services</th>
              <th className="px-5 py-3">Budget</th>
              <th className="px-5 py-3">Timeline</th>
              <th className="px-5 py-3">Submitted</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((q) => (
              <tr key={q._id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="font-semibold text-navy">{q.name}</div>
                  <div className="mt-1 flex flex-col gap-0.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Mail size={11} /> {q.email}</span>
                    <span className="flex items-center gap-1"><Phone size={11} /> {q.phone}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-600">{q.business}</td>
                <td className="px-5 py-4 text-slate-600">
                  {Array.isArray(q.services) ? q.services.join(", ") : q.services}
                </td>
                <td className="px-5 py-4 text-slate-600">{q.budget}</td>
                <td className="px-5 py-4 text-slate-600">{q.timeline}</td>
                <td className="px-5 py-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(q.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <ActionButtons id={q._id} status={q.status} onDelete={onDelete} onMarkRead={onMarkRead} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 sm:hidden">
        {data.map((q) => (
          <div key={q._id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-navy">{q.name}</p>
                <p className="text-xs text-slate-500">{q.business}</p>
              </div>
              <span className="flex items-center gap-1 whitespace-nowrap text-[11px] text-slate-400">
                <Calendar size={10} />
                {new Date(q.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
              </span>
            </div>
            <div className="mt-2 space-y-1 text-xs text-slate-500">
              <p className="flex items-center gap-1"><Mail size={11} /> {q.email}</p>
              <p className="flex items-center gap-1"><Phone size={11} /> {q.phone}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5 text-[11px]">
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600">
                {Array.isArray(q.services) ? q.services.join(", ") : q.services}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600">{q.budget}</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600">{q.timeline}</span>
            </div>
            <div className="mt-3">
              <ActionButtons id={q._id} status={q.status} onDelete={onDelete} onMarkRead={onMarkRead} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ContactsTable({ data, onDelete, onMarkRead }) {
  return (
    <>
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase text-slate-500">
            <tr>
              <th className="px-5 py-3">Contact</th>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Subject</th>
              <th className="px-5 py-3">Message</th>
              <th className="px-5 py-3">Submitted</th>
              <th className="px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((c) => (
              <tr key={c._id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <div className="font-semibold text-navy">{c.name}</div>
                  <div className="mt-1 flex flex-col gap-0.5 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Mail size={11} /> {c.email}</span>
                    <span className="flex items-center gap-1"><Phone size={11} /> {c.phone}</span>
                  </div>
                </td>
                <td className="px-5 py-4 text-slate-600">{c.company || "-"}</td>
                <td className="px-5 py-4 text-slate-600">{c.subject}</td>
                <td className="px-5 py-4 max-w-xs truncate text-slate-600" title={c.message}>{c.message}</td>
                <td className="px-5 py-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={11} />
                    {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <ActionButtons id={c._id} status={c.status} onDelete={onDelete} onMarkRead={onMarkRead} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-100 sm:hidden">
        {data.map((c) => (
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
              {c.company && <p className="flex items-center gap-1"><Building2 size={11} /> {c.company}</p>}
            </div>
            <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">{c.message}</p>
            <div className="mt-3">
              <ActionButtons id={c._id} status={c.status} onDelete={onDelete} onMarkRead={onMarkRead} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}