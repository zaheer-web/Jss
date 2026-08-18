import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({ title, subtitle, image, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1524]/95 via-[#131f34]/85 to-[#182840]/40" />
      </div>
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />
      <div className="container-x relative py-24 sm:py-32">
        <div className="max-w-2xl text-white">
          <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">
            {crumbs.map((c, i) => (
              <span key={i}>
                <Link to={c.to} className="hover:text-white">{c.label}</Link>
                {i < crumbs.length - 1 && <ChevronRight size={12} className="mx-1 inline" />}
              </span>
            ))}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 text-base text-white/85 sm:text-lg">{subtitle}</p>}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-bg" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 60%)" }} />
    </section>
  );
}