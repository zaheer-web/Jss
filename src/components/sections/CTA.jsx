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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-navy to-navy-soft p-10 sm:p-14">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl text-white">
              <h3 className="text-3xl font-extrabold sm:text-4xl">{title}</h3>
              <p className="mt-3 text-white/85">{subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={primary.to} className="btn-primary">
                {primary.label} <ArrowRight size={16} />
              </Link>
              <a href={`tel:${COMPANY.phone}`} className="btn-outline">
                <Phone size={16} /> {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
