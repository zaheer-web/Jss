import { useEffect } from "react";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import PageHero from "../components/sections/PageHero.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import CTA from "../components/sections/CTA.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";

export default function About() {
  useEffect(() => {
    document.title = "About Us | Jiyalal Suraksha Solution Pvt. Ltd.";
  }, []);

  return (
    <>
     <PageHero
  title="A New Venture in Healthcare, Fire Safety & Manpower Solutions"
  subtitle="Jiyalal Suraksha Solution Pvt. Ltd. is committed to delivering reliable Hospital Registration, Fire NOC Consultancy, NABH, PNDT & MTP Registration, Medical Equipment, Security & Manpower Services, Uniform & Linen Supply, and complete Healthcare Support Services across India."
  image="/ha-2.jpeg"
  crumbs={[
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
  ]}
/>

     {/* Story */}
<section className="section-y">
  <div className="container-x grid items-center gap-12 lg:grid-cols-2">
    <div>
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">
        Our Story
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
        A New Venture Driven by Experience & Commitment
      </h2>

      <p className="mt-4 text-slate-600">
        <strong>Jiyalal Suraksha Solution Pvt. Ltd.</strong> is a growing
        startup established with a vision to provide reliable healthcare,
        fire safety, compliance, and manpower solutions under one roof.
        Founded by professionals with extensive industry expertise, we are
        committed to delivering dependable services with professionalism,
        integrity, and customer satisfaction.
      </p>

      <p className="mt-3 text-slate-600">
        We offer a comprehensive range of services including
        <strong>
          {" "}
          Hospital Registration, Fire NOC Consultancy, NABH, PNDT & MTP
          Registration, Medical Negligence Consultancy, Security &
          Manpower Services, Medical Equipment & Furniture, Uniform &
          Linen Supply, and Rice & Pickle Trading.
        </strong>{" "}
        Our goal is to build lasting relationships by providing quality
        solutions, transparent communication, timely execution, and
        dedicated support to hospitals, healthcare institutions,
        businesses, and organizations across India.
      </p>
    </div>

    <div className="relative">
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] opacity-10 blur-2xl" />
      <img
        src="/im1.png"
        alt="Jiyalal Suraksha Solution Pvt. Ltd."
        className="w-full rounded-3xl shadow-2xl ring-1 ring-[#C7A05C]/20"
      />
    </div>
  </div>
</section>

     {/* Mission Vision */}
      <section className="section-y bg-white">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {[
            {
              icon: Target,
              title: "Our Mission",
              body: "To provide reliable healthcare consultancy, Fire NOC services, manpower solutions, medical equipment supply and compliance support with the highest standards of professionalism, quality and customer satisfaction.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              body: "To become India's most trusted healthcare consultancy and integrated service provider by delivering innovative, compliant and customer-focused solutions for hospitals, healthcare institutions, businesses and government organizations.",
            },
            {
              icon: Heart,
              title: "Our Commitment",
              body: "We are committed to delivering transparent, ethical and dependable services while building long-term relationships through quality, integrity, timely execution and continuous support.",
            },
          ].map((m) => (
            <div
              key={m.title}
              className="rounded-2xl border border-slate-100 bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C]">
                <m.icon size={26} />
              </div>

              <h3 className="text-xl font-extrabold text-navy">
                {m.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {m.body}
              </p>
            </div>
          ))}
        </div>
      </section>
            {/* Values */}
      <section className="section-y">
        <div className="container-x">
          <SectionTitle
            eyebrow="Our Core Values"
            title="The Principles That Guide Every Service"
            subtitle="Our commitment to quality, professionalism and customer satisfaction is reflected in everything we do."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Integrity",
                desc: "We conduct every project with honesty, transparency and ethical business practices to build lasting trust with our clients.",
              },
              {
                icon: Award,
                title: "Quality",
                desc: "From consultancy to manpower and medical equipment supply, we maintain the highest standards of quality and professionalism.",
              },
              {
                icon: Users,
                title: "Customer Commitment",
                desc: "Understanding client requirements and delivering dependable solutions with timely support is our highest priority.",
              },
              {
                icon: Sparkles,
                title: "Excellence",
                desc: "We continuously improve our services, ensuring complete compliance, innovation and reliable solutions for every client.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#C7A05C] text-navy">
                  <v.icon size={24} />
                </div>

                <h4 className="text-lg font-bold text-navy">
                  {v.title}
                </h4>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Call To Action */}
      <CTA />
    </>
  );
}