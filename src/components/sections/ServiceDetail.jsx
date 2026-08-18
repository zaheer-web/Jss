import { CheckCircle2, ArrowRight, Package, Factory } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "./PageHero.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import Timeline from "../ui/Timeline.jsx";
import FAQ from "./FAQ.jsx";
import CTA from "./CTA.jsx";

export default function ServiceDetail({ data, slug }) {
  return (
    <>
      <PageHero
        title={data.title}
        subtitle={data.heroSubtitle}
        image={data.heroImage}
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: data.title, to: "#" },
        ]}
      />
      {/* Overview */}
      <section className="section-y">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">Overview</div>
            <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{data.overview.title}</h2>
            <p className="mt-4 text-slate-600">{data.overview.body}</p>
            <div className="mt-6 flex gap-3">
              <Link
                to={`/quote?service=${encodeURIComponent(slug)}`}
                state={{ service: slug }}
                className="btn-primary text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
              >
                Request Quote <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn-navy">Talk to us</Link>
            </div>
          </div>
          <div className="relative">
            <img src={data.overview.image} alt="" className="w-full rounded-3xl object-cover shadow-2xl" />
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-[#C7A05C] p-6 shadow-xl sm:block">
              <div className="text-3xl font-extrabold text-navy">15+</div>
              <div className="text-xs font-semibold text-navy/80">Years Team Experience</div>
            </div>
          </div>
        </div>
      </section>
      {/* Benefits */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle eyebrow="Key Benefits" title="What You Get With JSS" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.benefits.map((b, i) => (
              <div key={i} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition ">
                <CheckCircle2 className="mb-3 text-[#C7A05C]" />
                <h4 className="text-base font-bold text-navy">{b.title}</h4>
                <p className="mt-1 text-sm text-slate-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Features */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="Full Feature List" title="Everything Included In This Vertical" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.features.map((f, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C7A05C]/20 text-[#C7A05C]">
                  <CheckCircle2 size={16} />
                </span>
                <span className="text-sm font-medium text-navy">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Process */}
      <section className="relative overflow-hidden section-y bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840]">
        <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />
        <div className="container-x relative">
          <SectionTitle eyebrow="Working Process" title="A Predictable, Repeatable Playbook" light />
          <div className="rounded-3xl bg-white p-8 sm:p-10">
            <Timeline steps={data.process} />
          </div>
        </div>
      </section>
      {/* Equipment / Products */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="Products & Inventory" title="Equipment We Supply" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.equipment.map((e, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm">
                <div className="rounded-lg bg-navy/5 p-2 text-navy">
                  {i % 2 ? <Factory size={18} /> : <Package size={18} />}
                </div>
                <span className="text-sm font-semibold text-navy">{e}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Gallery */}
      <section className="section-y bg-white">
        <div className="container-x">
          <SectionTitle eyebrow="Gallery" title="On-Site Snapshots" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.gallery.map((g, i) => (
              <div key={i} className="group overflow-hidden rounded-2xl shadow-md">
                <img src={g} alt="" className="h-56 w-full object-cover transition duration-500 group-hover:scale-110" />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Industries */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle eyebrow="Industries Served" title="Where This Service Is Deployed" />
          <div className="flex flex-wrap justify-center gap-3">
            {data.industries.map((i) => (
              <span key={i} className="rounded-full border-2 border-navy bg-white px-5 py-2 text-sm font-semibold text-navy">
                {i}
              </span>
            ))}
          </div>
        </div>
      </section>
      <FAQ items={data.faq} title={`${data.title} — FAQs`} eyebrow="Common Questions" />
      <CTA
        title={`Ready to start with ${data.title.toLowerCase()}?`}
        subtitle="Get a tailored proposal, site visit and transparent quote within 24 hours."
      />
    </>
  );
}