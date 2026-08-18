import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight, Percent } from "lucide-react";
import Logo from "../ui/Logo.jsx";
import { NAV_LINKS, SERVICES } from "../../utils/constants.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [showDiscount, setShowDiscount] = useState(false);
  const location = useLocation();

  // Tracks if the popup has already been shown this page load
  const hasShownRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
  }, [location.pathname]);

  // Lock body scroll while popup is open
  useEffect(() => {
    document.body.style.overflow = showDiscount ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [showDiscount]);

  const handleServiceClick = () => {
    setMegaOpen(false);
    if (!hasShownRef.current) {
      hasShownRef.current = true;
      setShowDiscount(true);
    }
  };

  return (
    <>
      {/* ── Discount Popup Modal (responsive, scrollable) ───────────────────────────── */}
{showDiscount && (
  <div
    className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0d1524]/70 p-3 backdrop-blur-sm animate-[fadeIn_0.25s_ease-out] sm:p-4"
    onClick={() => setShowDiscount(false)}
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl bg-white shadow-2xl animate-[popIn_0.3s_ease-out] sm:rounded-3xl lg:max-h-[85vh] lg:flex-row"
    >
      {/* Close button - always fixed within popup, visible on scroll */}
      <button
        aria-label="Close"
        onClick={() => setShowDiscount(false)}
        className="sticky right-4 top-4 z-10 ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-navy shadow-md transition hover:bg-[#C7A05C] hover:text-navy sm:h-9 sm:w-9"
      >
        <X size={16} />
      </button>

      <div className="-mt-8 flex flex-col lg:-mt-0 lg:flex-row">
        {/* Left: Visual / Brand side */}
        <div className="relative flex min-h-[160px] flex-col justify-center overflow-hidden bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] p-6 text-white sm:min-h-[220px] sm:p-8 lg:min-h-full lg:w-2/5 lg:p-10">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C7A05C]/20 blur-2xl sm:h-40 sm:w-40" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#C7A05C]/10 blur-2xl sm:h-40 sm:w-40" />
          <div className="relative">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#C7A05C] text-navy sm:h-14 sm:w-14 sm:rounded-2xl">
              <Percent size={22} className="sm:hidden" />
              <Percent size={28} className="hidden sm:block" />
            </span>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight sm:mt-5 sm:text-3xl lg:text-4xl">
              20% OFF
            </h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-[#C7A05C] sm:text-sm">
              On 2 or more services
            </p>
            <p className="mt-3 text-xs text-white/80 sm:mt-4 sm:text-sm">
              Combine any two or more of our services — fire safety, security & manpower,
              medical equipment, uniform & linen or food-grade supply — and unlock a flat 20%
              discount on your quote.
            </p>
          </div>
        </div>

        {/* Right: Content / CTA side */}
        <div className="flex flex-1 flex-col justify-center p-6 sm:p-8 lg:p-12">
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#C7A05C] sm:text-xs sm:tracking-[0.3em]">
            Limited Time Offer
          </div>
          <h4 className="text-xl font-extrabold text-navy sm:text-2xl lg:text-3xl">
            Don't Miss Out On Big Savings
          </h4>
          <p className="mt-3 text-sm text-slate-600 sm:mt-4">
            Whether you're securing a hospital, a hotel, a factory or a residential campus —
            bundling services with JSS means better coverage and a better price. Our team
            will apply the discount automatically when you request a quote for two or more
            services.
          </p>

          <ul className="mt-4 space-y-2 sm:mt-6 sm:space-y-3">
            {[
              "Applicable across all 5 service verticals",
              "No hidden conditions — instant 20% off",
              "Dedicated account manager for bundled contracts",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C7A05C]" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Link
              to="/quote"
              onClick={() => setShowDiscount(false)}
              className="btn-primary justify-center text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
            >
              Get a Discount <ArrowRight size={16} />
            </Link>
            <button
              onClick={() => setShowDiscount(false)}
              className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-navy transition hover:bg-slate-50"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
)}

      <header
        className={`sticky top-0 z-50 w-full transition-all overflow-visible ${
          scrolled ? "bg-white/95 shadow-lg backdrop-blur" : "bg-white"
        }`}
      >
        <nav className="container-x relative flex items-center justify-between py-5">
          {/* Logo wrapper - overlaps below the navbar like a badge */}
          <Link to="/" className="relative z-10 flex items-center  ">
            <div className="absolute -bottom-6 left-0 flex h-20 w-20  items-center justify-center rounded-full  shadow-xl sm:-bottom-18 sm:h-30 sm:w-30 lg:-bottom-26 lg:h-38 lg:w-38">
              <Logo className="h-full w-full rounded-full object-contain p-1 " />
            </div>
            <div className="h-8 w-16 sm:w-20 lg:w-24" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) =>
              link.hasMega ? (
                <li
                  key={link.to}
                  className="relative "
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <NavLink
                    to={link.to}
                    onClick={handleServiceClick}
                    className={({ isActive }) =>
                      `flex items-center gap-1 rounded-md px-4  py-2 text-sm font-semibold transition ${
                        isActive ? "text-[#C7A05C]" : "text-navy hover:text-[#C7A05C]"
                      }`
                    }
                  >
                    {link.label} <ChevronDown size={14} />
                  </NavLink>
                  {megaOpen && (
                    <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-2">
                      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-2xl">
                        {SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to={s.to}
                            onClick={handleServiceClick}
                            className="group flex items-start gap-3 rounded-xl p-3 hover:bg-navy/5"
                          >
                            <img
                              src={s.image}
                              alt=""
                              loading="lazy"
                              className="h-14 w-14 rounded-lg object-cover"
                            />
                            <div>
                              <div className="text-sm font-bold text-navy group-hover:text-[#C7A05C]">
                                {s.title}
                              </div>
                              <div className="text-xs text-slate-500">{s.short}</div>
                            </div>
                          </Link>
                        ))}

                        {/* 6th slot: Discount Promo Card */}
<Link
  to="/quote"
  onClick={handleServiceClick}
  className="group flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-[#C7A05C] bg-[#C7A05C]/10 p-3 text-left transition hover:bg-[#C7A05C]/20"
>
  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#C7A05C] text-navy">
    <Percent size={22} />
  </span>
  <div>
    <div className="text-sm font-bold text-navy">20% OFF</div>
    <div className="text-xs text-slate-600">
      Choose 2+ services &amp; save
    </div>
  </div>
</Link>

                        <Link
  to="/services"
  onClick={() => setMegaOpen(false)}
  className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] px-4 py-3 text-sm font-semibold text-white hover:text-[#C7A05C]"
>
  Explore services <ArrowRight size={16} />
</Link>
                      </div>
                    </div>
                  )}
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `rounded-md px-4 py-2 text-sm font-semibold transition ${
                        isActive ? "text-[#C7A05C]" : "text-navy hover:text-[#C7A05C]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              )
            )}
            <li>
              <Link
                to="/quote"
                className="btn-primary ml-3 text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
              >
                Request A Quote <ArrowRight size={16} />
              </Link>
            </li>
          </ul>

          <button
            className="rounded-lg p-2 text-navy lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-slate-100 bg-white lg:hidden">
            <ul className="container-x flex flex-col gap-1 py-3">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    onClick={l.hasMega ? handleServiceClick : undefined}
                    className={({ isActive }) =>
                      `block rounded-md px-3 py-2 text-sm font-semibold ${
                        isActive
                          ? "bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C]"
                          : "text-navy hover:bg-slate-100 "
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2">
                <Link
                  to="/quote"
                  className="btn-primary w-full justify-center text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
                >
                  Request A Quote
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.92) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>
  );
}