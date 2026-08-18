import {
  Award,
  Clock,
  Users2,
  ShieldCheck,
  HandCoins,
  Sparkles,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle.jsx";

const items = [
  {
    icon: Award,
    title: "Experienced Leadership",
    desc: "Our company is led by professionals with extensive industry knowledge, bringing practical expertise and a commitment to delivering reliable solutions.",
  },
  {
    icon: Clock,
    title: "Timely Project Execution",
    desc: "We value your time by ensuring every project is planned, managed, and completed efficiently without compromising on quality.",
  },
  {
    icon: Users2,
    title: "Customer-Focused Approach",
    desc: "We work closely with every client to understand their unique requirements and deliver customized solutions with dedicated support.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Compliance Solutions",
    desc: "From Hospital Registration and Fire NOC Consultancy to NABH, PNDT, MTP Registration, and Medical Negligence Consultancy, we provide end-to-end compliance services under one roof.",
  },
  {
    icon: HandCoins,
    title: "Affordable & Transparent Pricing",
    desc: "We believe in fair pricing, honest communication, and delivering excellent value through quality services without hidden costs.",
  },
  {
    icon: Sparkles,
    title: "Reliable PAN India Services",
    desc: "From healthcare consultancy and manpower services to medical equipment and institutional support, we are committed to serving clients across India with professionalism and care.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Why Choose Us"
          title="Your Trusted Partner for Healthcare, Fire Safety & Manpower Solutions"
          subtitle="As a growing startup, Jiyalal Suraksha Solution Pvt. Ltd. is committed to delivering reliable, compliant, and customer-focused solutions with professionalism, quality, and integrity."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#192942] text-[#C7A05C]">
                <it.icon size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#192942]">
                {it.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {it.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}