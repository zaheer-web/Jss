import { useEffect, useState } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import PageHero from "../components/sections/PageHero.jsx";
import { SERVICES } from "../utils/constants.js";

const STEPS = ["Business Type", "Services", "Budget", "Timeline", "Requirements", "Contact"];
const BUSINESS = ["Hospital / Clinic", "Hotel / Resort", "Corporate Office", "Factory / Warehouse", "Residential Society", "Institution / Government", "Other"];
const BUDGETS = ["Under ₹1 Lakh", "₹1 – 5 Lakh", "₹5 – 25 Lakh", "₹25 Lakh – 1 Crore", "Above ₹1 Crore"];
const TIMELINES = ["Immediate (within 2 weeks)", "1–2 months", "3–6 months", "Just exploring"];

// Backend API base URL. In dev this is your local server; in production
// set VITE_API_URL in your hosting provider's environment variables.
const API_URL = import.meta.env.VITE_API_URL || "https://jiyalal-backend.onrender.com";

export default function RequestQuote() {
  const [searchParams] = useSearchParams();
  const location = useLocation();

  // Service slug can arrive either via ?service=... query param
  // or via router state (state={{ service: slug }}) from the Link.
  const incomingService = searchParams.get("service") || location.state?.service || "";

  // Match by slug first (exact, reliable), fall back to title match
  // in case an older link only passed the title text.
  const matchedService = SERVICES.find(
    (s) =>
      s.slug === incomingService ||
      s.title?.toLowerCase() === incomingService.toLowerCase()
  );

  const [step, setStep] = useState(0);
  const [showAll, setShowAll] = useState(false); // true once user opts out of the locked single-service view
  const [data, setData] = useState({
    business: "",
    services: matchedService ? [matchedService.slug] : [],
    budget: "",
    timeline: "",
    req: "",
    name: "",
    email: "",
    phone: "",
  });
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Request a Quote — JSS";
  }, []);

  // Safety net: if the matched service becomes available after first
  // render, still pre-select it without wiping other selections —
  // but skip this once the user has chosen to see all services.
  useEffect(() => {
    if (!showAll && matchedService && !data.services.includes(matchedService.slug)) {
      setData((d) => ({ ...d, services: [...d.services, matchedService.slug] }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchedService?.slug, showAll]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const toggleService = (slug) =>
    setData((d) => ({
      ...d,
      services: d.services.includes(slug) ? d.services.filter((s) => s !== slug) : [...d.services, slug],
    }));

  // Called by the final "Submit" button. Sends the collected form data
  // to the Express backend (POST /api/quotes).
  const handleSubmit = async () => {
    setError("");

    // Basic client-side check before hitting the network
    if (!data.name || !data.email || !data.phone) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }

      setDone(true);
    } catch (err) {
      // err.message covers both network failures (backend not running)
      // and validation errors returned by the server
      setError(
        err.message === "Failed to fetch"
          ? "Could not reach the server. Please check your connection and try again."
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        title="Request A Custom Quote"
        subtitle="Six quick steps. Under two minutes. A tailored proposal in your inbox within 24 hours."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=80"
        crumbs={[{ label: "Home", to: "/" }, { label: "Quote", to: "/quote" }]}
      />
      <section className="section-y">
        <div className="container-x max-w-3xl">
          {/* Stepper */}
          <div className="mb-8 flex items-center justify-between">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1 text-center">
                <div className={`mx-auto flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${
                  i <= step ? "bg-[#C7A05C] text-navy" : "bg-slate-200 text-slate-500"
                }`}>{i + 1}</div>
                <div className={`mt-1 hidden text-[10px] font-semibold uppercase sm:block ${
                  i <= step ? "text-navy" : "text-slate-400"
                }`}>{s}</div>
              </div>
            ))}
          </div>
          {done ? (
            <div className="rounded-3xl bg-white p-10 text-center shadow-xl">
              <CheckCircle2 className="mx-auto text-green-500" size={56} />
              <h2 className="mt-4 text-2xl font-extrabold text-navy">Thank you!</h2>
              <p className="mt-2 text-slate-600">Your request has been received. A JSS specialist will call you within 24 hours.</p>
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-6 shadow-xl sm:p-10">
              {step === 0 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">What best describes your business?</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {BUSINESS.map((b) => (
                      <button key={b} onClick={() => setData({ ...data, business: b })} className={`rounded-xl border-2 p-4 text-left text-sm font-semibold transition ${
                        data.business === b ? "border-[#C7A05C] bg-[#C7A05C]/10 text-navy" : "border-slate-200 text-navy hover:border-[#C7A05C]"
                      }`}>{b}</button>
                    ))}
                  </div>
                </>
              )}
              {step === 1 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">Which services do you need?</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {matchedService && !showAll
                      ? "Pre-selected based on the page you came from."
                      : "Select all that apply."}
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {/* If the user arrived from a specific service page, show only that
                        service (locked/selected) instead of the full list — unless
                        they've chosen to see everything. */}
                    {(matchedService && !showAll ? [matchedService] : SERVICES).map((s) => (
                      <button
                        key={s.slug}
                        onClick={() => (matchedService && !showAll ? null : toggleService(s.slug))}
                        disabled={matchedService && !showAll}
                        className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition ${
                          data.services.includes(s.slug) ? "border-[#C7A05C] bg-[#C7A05C]/10" : "border-slate-200 hover:border-[#C7A05C]"
                        } ${matchedService && !showAll ? "cursor-default" : ""}`}
                      >
                        <div className={`flex h-5 w-5 items-center justify-center rounded ${
                          data.services.includes(s.slug) ? "bg-[#C7A05C] text-navy" : "border-2 border-slate-300"
                        }`}>
                          {data.services.includes(s.slug) && <CheckCircle2 size={14} />}
                        </div>
                        <span className="text-sm font-semibold text-navy">{s.title}</span>
                      </button>
                    ))}
                  </div>
                  {matchedService && !showAll && (
                    <button
                      onClick={() => {
                        setShowAll(true);
                        setData((d) => ({ ...d, services: [] }));
                      }}
                      className="mt-4 text-xs font-semibold text-slate-500 underline hover:text-navy"
                    >
                      Not what you need? Show all services instead
                    </button>
                  )}
                </>
              )}
              {step === 2 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">What is your estimated budget?</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {BUDGETS.map((b) => (
                      <button key={b} onClick={() => setData({ ...data, budget: b })} className={`rounded-xl border-2 p-4 text-left text-sm font-semibold transition ${
                        data.budget === b ? "border-[#C7A05C] bg-[#C7A05C]/10" : "border-slate-200 hover:border-[#C7A05C]"
                      }`}>{b}</button>
                    ))}
                  </div>
                </>
              )}
              {step === 3 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">When do you need this?</h3>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {TIMELINES.map((t) => (
                      <button key={t} onClick={() => setData({ ...data, timeline: t })} className={`rounded-xl border-2 p-4 text-left text-sm font-semibold transition ${
                        data.timeline === t ? "border-[#C7A05C] bg-[#C7A05C]/10" : "border-slate-200 hover:border-[#C7A05C]"
                      }`}>{t}</button>
                    ))}
                  </div>
                </>
              )}
              {step === 4 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">Tell us your requirements</h3>
                  <textarea
                    rows={6}
                    value={data.req}
                    onChange={(e) => setData({ ...data, req: e.target.value })}
                    placeholder="Describe scope, headcount, sites, quantities, or any specific compliance needs…"
                    className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
                  />
                </>
              )}
              {step === 5 && (
                <>
                  <h3 className="text-xl font-extrabold text-navy">Your contact details</h3>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <input required placeholder="Full Name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none" />
                    <input required type="email" placeholder="Email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none" />
                    <input required placeholder="Phone" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none sm:col-span-2" />
                  </div>
                  {error && (
                    <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                      {error}
                    </p>
                  )}
                </>
              )}
              <div className="mt-8 flex items-center justify-between">
                <button onClick={prev} disabled={step === 0 || submitting} className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-semibold text-navy disabled:opacity-40">
                  <ArrowLeft size={14} /> Back
                </button>
                {step < STEPS.length - 1 ? (
                  <button
                    onClick={next}
                    className="btn-primary text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
                  >
                    Next <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={submitting}
                    className="btn-primary text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524] disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit"} <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}