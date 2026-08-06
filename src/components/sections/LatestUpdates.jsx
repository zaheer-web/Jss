import { Calendar, ArrowRight } from "lucide-react";
import SectionTitle from "../ui/SectionTitle.jsx";
const posts = [
  {
    tag: "Fire Safety",
    date: "12 Oct 2025",
    title: "Maharashtra Fire NOC — What Changed In 2025",
    excerpt: "A short compliance briefing on the latest amendments to the Maharashtra Fire Prevention Act relevant to Grade-A commercial buildings.",
    img: "https://images.unsplash.com/photo-1523878248825-6b3f10c1f0ec?auto=format&fit=crop&w=1000&q=80",
  },
  {
    tag: "Manpower",
    date: "02 Oct 2025",
    title: "Guard Onboarding SLA Reduced to 24 Hours",
    excerpt: "How our new digital verification pipeline halved the industry-standard PSARA guard deployment window.",
    img: "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&w=1000&q=80",
  },
  {
    tag: "Medical",
    date: "18 Sep 2025",
    title: "ICU Bed Refurbishment Programme Launched",
    excerpt: "A structured buy-back and upgrade programme for hospitals looking to modernise five-year-old ICU inventory.",
    img: "https://images.unsplash.com/photo-1587351021355-a479a299d2f9?auto=format&fit=crop&w=1000&q=80",
  },
];
export default function LatestUpdates() {
  return (
    <section className="section-y bg-bg">
      <div className="container-x">
        <SectionTitle eyebrow="News & Insights" title="Latest From JSS" />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p, i) => (
            <article key={i} className="card-elevated overflow-hidden">
              <img src={p.img} alt={p.title} className="h-48 w-full object-cover" />
              <div className="p-5">
                <div className="mb-2 flex items-center gap-3 text-xs">
                  <span className="rounded-full bg-gold/20 px-2 py-1 font-bold text-gold">{p.tag}</span>
                  <span className="flex items-center gap-1 text-slate-500"><Calendar size={12} /> {p.date}</span>
                </div>
                <h3 className="text-base font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.excerpt}</p>
                <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-gold">
                  Read More <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}