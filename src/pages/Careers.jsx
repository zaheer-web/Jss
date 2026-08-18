import { useEffect, useState } from "react";
import { Briefcase, MapPin, Clock, Upload, CheckCircle2 } from "lucide-react";
import PageHero from "../components/sections/PageHero.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
const jobs = [
  {
    title: "Healthcare Consultant",
    location: "Delhi NCR",
    type: "Full Time",
    exp: "Experience Preferred",
  },
  {
    title: "Fire Safety Executive",
    location: "Delhi NCR",
    type: "Full Time",
    exp: "Experience Preferred",
  },
  {
    title: "Security Supervisor",
    location: "Delhi NCR",
    type: "Full Time",
    exp: "Experience Preferred",
  },
  {
    title: "Business Development Executive",
    location: "Delhi NCR",
    type: "Full Time",
    exp: "Experience Preferred",
  },
];
const perks = [
  "Professional Working Environment",
  "Career Growth Opportunities",
  "Learning & Skill Development",
  "Supportive Team Culture",
  "Performance-Based Recognition",
  "Long-Term Career Opportunities",
];
export default function Careers() {
  const [sent, setSent] = useState(false);
  useEffect(() => { document.title = "Careers — JSS"; }, []);
  return (
    <>
     <PageHero
  title="Careers"
  subtitle="Join Jiyalal Suraksha Solution Pvt. Ltd. and become part of a professional team committed to delivering quality healthcare consultancy, Fire Safety, manpower and institutional support services."
  image="/ha-8.png"
  crumbs={[
    { label: "Home", to: "/" },
    { label: "Careers", to: "/careers" },
  ]}
/>
      {/* Culture */}
     <section className="section-y">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <img src="/im7.png" alt="Team" className="rounded-3xl shadow-2xl" />
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">Our Culture</div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
             Work With A Team That Values Quality & Integrity
            </h2>
            <p className="mt-4 text-slate-600">
              At Jiyalal Suraksha Solution Pvt. Ltd., we believe in professionalism, teamwork and continuous learning. We provide a positive work environment where every employee is encouraged to grow while delivering quality services to our clients.
            </p>
            <p className="mt-3 text-slate-600">
             We welcome dedicated professionals who are passionate about healthcare consultancy, Fire Safety, manpower services and customer satisfaction.
            </p>
          </div>
        </div>
      </section>
      {/* Benefits */}
     <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle eyebrow="What You Get" title="Benefits Of Joining JSS" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p) => (
              <div key={p} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#C7A05C]" />
                <span className="text-sm font-medium text-navy">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Open positions */}
    <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="Open Positions" title="Currently Hiring" />
          <div className="grid gap-4 md:grid-cols-2">
            {jobs.map((j) => (
              <div key={j.title} className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-md">
                <div>
                  <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#C7A05C]/20 px-3 py-1 text-xs font-bold text-[#C7A05C]">
                    <Briefcase size={12} /> {j.type}
                  </div>
                  <h4 className="text-base font-bold text-navy">{j.title}</h4>
                  <div className="mt-1 flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {j.location}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {j.exp}</span>
                  </div>
                </div>
                <a href="#apply" className="btn-navy text-xs">Apply</a>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Apply form */}
    <section id="apply" className="relative overflow-hidden section-y bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840]">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />
        <div className="container-x relative">
          <SectionTitle eyebrow="Apply Now" title="Send Us Your Resume" light />
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); e.currentTarget.reset(); }}
            className="mx-auto max-w-3xl rounded-3xl bg-white p-6 sm:p-10 shadow-2xl"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input required placeholder="Full Name" className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none" />
              <input required type="email" placeholder="Email" className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none" />
              <input required placeholder="Phone" className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none" />
              <select required className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none">
                <option value="">Select Position</option>
                {jobs.map((j) => <option key={j.title}>{j.title}</option>)}
              </select>
              <input placeholder="Years of Experience" className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none sm:col-span-2" />
              <textarea rows={4} placeholder="Cover note (optional)" className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none sm:col-span-2" />
              <label className="flex cursor-pointer items-center gap-3 rounded-lg border-2 border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500 hover:border-[#C7A05C] sm:col-span-2">
                <Upload size={16} /> Upload resume (PDF/DOC)
                <input type="file" accept=".pdf,.doc,.docx" className="hidden" />
              </label>
            </div>
            <button className="btn-primary mt-6 text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]">
              Submit Application
            </button>
            {sent && <p className="mt-4 text-sm font-semibold text-green-600">Thank you! Our HR team will get back within 3 working days.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
