import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "../../utils/constants.js";

export default function CTA({
  title = "Ready to build a safer, better-run workplace?",
  subtitle = "Talk to a JSS specialist. One call unlocks fire, security, medical, uniform and supply solutions.",
  primary = { to: "/quote", label: "Request A Quote" },
}) {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] p-10 sm:p-14">
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-white">
              <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h3>
              <p className="mt-3 text-white/85">{subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={primary.to}
                className="btn-primary justify-center text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
              >
                {primary.label} <ArrowRight size={16} />
              </Link>
              <a
                href={`tel:${COMPANY.phone}`}
                className="btn-outline justify-center border-[#C7A05C]/40 text-white hover:border-[#C7A05C] hover:text-[#C7A05C]"
              >
                <Phone size={16} /> {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}