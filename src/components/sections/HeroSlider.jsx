import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import Logo from "../ui/Logo.jsx";

// The five service verticals, in the exact order the business wants them presented.
// Order carries meaning here — it mirrors how the company itself lists its offerings —
// so the numbered "01 / 05" treatment in the slider is earned, not decorative.
const HERO_SERVICES = [
  {
    tag: "Fire Safety",
    title: "Fire Safety Equipment Installation",
    desc: "Complete installation, testing and AMC of fire detection & suppression systems — engineered to keep your premises compliant, safe and audit-ready from day one.",
  },
  {
    tag: "Manpower Supply",
    title: "Security Guards & Housekeeping",
    desc: "Verified, trained security personnel and housekeeping staff — deployed and managed for hospitals, hotels, factories and residential campuses, with zero hassle for you.",
  },
  {
    tag: "Trading",
    title: "Rice & Pickle Trading",
    desc: "Fresh sourcing and bulk supply of quality rice and pickle products for institutional kitchens, canteens and retailers — built on trust and consistent quality.",
  },
  {
    tag: "Medical Supply",
    title: "Medical Equipment & Furniture",
    desc: "Supply of hospital beds, furniture and medical equipment — durable, dependable and ready for everyday clinical use.",
  },
  {
    tag: "Uniform & Linen",
    title: "Medical Staff Uniform & Linen",
    desc: "End-to-end uniform and linen supply with scheduled laundry and rotation service, so your staff and wards always stay ward-ready.",
  },
];

const AUTO_MS = 4500;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef(null);

  const next = useCallback(() => setIndex((i) => (i + 1) % HERO_SERVICES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + HERO_SERVICES.length) % HERO_SERVICES.length), []);

  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(next, AUTO_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, next]);

  const active = HERO_SERVICES[index];

  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840]">
      {/* faint corner accents to tie back into the navy/gold system */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />

      <div className="container-x relative grid grid-cols-1 items-center gap-10 py-14 sm:py-16 lg:grid-cols-2 lg:gap-8 lg:py-24">
        {/* ── LEFT: content + slider (appears first / on top on mobile) ───────── */}
        <div className="order-1 flex flex-col">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#C7A05C]/40 bg-[#C7A05C]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C7A05C] sm:text-xs">
            <ShieldCheck size={14} className="text-[#C7A05C]" />
            A New-Age Facility Partner
          </div>

          <h1 className="mt-4 text-[2.1rem] font-extrabold leading-[1.08] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.4rem]">
            Five services.
            <br />
            One <span className="relative inline-block text-[#C7A05C]">
              growing
              <svg
                className="absolute -bottom-1 left-0 w-full"
                height="8"
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
              >
                <path d="M1 5.5C40 1.5 160 1.5 199 5.5" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            promise.
          </h1>

          <p className="mt-4 max-w-md text-sm text-white sm:mt-5 sm:text-base">
            Built to solve real operational problems — fire safety compliance,
            trained manpower, medical supply and trading — all under one accountable roof.
          </p>

          {/* ── Signature element: rotating "duty board" service slider ───────── */}
          {/* <div
            className="relative mt-7 sm:mt-8"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl shadow-[#243755]/5"> */}
              {/* giant faint index number — the numbering is functional: it's literally which of the 5 services is showing */}
              {/* <span
                key={`num-${index}`}
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-6 select-none text-[6.5rem] font-black leading-none text-[#243755]/[0.05] animate-[fadeIn_0.4s_ease-out] sm:text-[8rem]"
              >
                {String(index + 1).padStart(2, "0")}
              </span> */}

              {/* <div className="relative flex items-center gap-4 border-b border-slate-100 bg-[#243755] px-5 py-3 sm:px-6">
                <span className="font-mono text-xs font-bold tracking-widest text-[#C7A05C]">
                  {String(index + 1).padStart(2, "0")} / {String(HERO_SERVICES.length).padStart(2, "0")}
                </span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  {active.tag}
                </span>
              </div> */}

              {/* <div key={index} className="relative min-h-[132px] px-5 py-5 animate-[slideIn_0.35s_ease-out] sm:px-6 sm:py-6">
                <h3 className="text-lg font-bold text-[#243755] sm:text-xl">{active.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{active.desc}</p>
              </div> */}

              {/* progress ticks act as both indicator + manual control */}
              {/* <div className="relative flex items-center justify-between gap-2 border-t border-slate-100 px-5 py-3 sm:px-6">
                <div className="flex gap-1.5">
                  {HERO_SERVICES.map((s, i) => (
                    <button
                      key={s.title}
                      aria-label={`Show ${s.title}`}
                      onClick={() => setIndex(i)}
                      className="group relative h-1.5 w-6 overflow-hidden rounded-full bg-slate-200 sm:w-8"
                    >
                      <span
                        className={`absolute inset-y-0 left-0 rounded-full bg-[#C7A05C] transition-all ${
                          i === index ? "w-full" : "w-0 group-hover:w-1/3"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    aria-label="Previous service"
                    onClick={prev}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#243755] transition hover:bg-[#243755] hover:text-white"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    aria-label="Next service"
                    onClick={next}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#243755] transition hover:bg-[#243755] hover:text-white"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div> */}

          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <Link
              to="/quote"
              className="btn-primary justify-center text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
            >
              Request A Quote <ArrowRight size={16} />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white transition hover:text-[#C7A05C]"
            >
              Explore all services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* ── RIGHT: company logo, appears second / below content on mobile ───── */}
        <div className="order-2 flex items-center justify-center lg:order-2">
          <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-126 lg:w-126">
            {/* ambient rings echoing the navbar's circular logo badge */}
           

            <div className="relative flex h-[95%] w-[95%] items-center justify-center rounded-full   p-6  ">
              <Logo className="h-full w-full object-contain" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[fadeIn_0\\.4s_ease-out\\],
          .animate-\\[slideIn_0\\.35s_ease-out\\],
          .animate-\\[spinSlow_28s_linear_infinite\\] {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}