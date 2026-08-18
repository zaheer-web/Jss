import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flame,
  ShieldCheck,
  Stethoscope,
  Shirt,
  Wheat,
} from "lucide-react";

import PageHero from "../components/sections/PageHero.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import CTA from "../components/sections/CTA.jsx";
import HowWeWork from "../components/sections/HowWeWork.jsx";
import { SERVICES } from "../utils/constants.js";

const iconMap = {
  Flame,
  ShieldCheck,
  Stethoscope,
  Shirt,
  Wheat,
};

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | Jiyalal Suraksha Solution Pvt. Ltd.";
  }, []);

  return (
    <>
      <PageHero
        title="Comprehensive Healthcare & Business Support Services"
        subtitle="From Hospital Registration and Fire NOC Consultancy to Security & Manpower Services, Medical Equipment, Uniform & Linen Supply, and Institutional Support, we provide complete solutions tailored to the diverse needs of hospitals, healthcare institutions, businesses, and organizations across India."
        image="/fa-2.jpg"
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
        ]}
      />

     <section className="section-y bg-slate-50">
        <div className="container-x">
          <SectionTitle
            eyebrow="Our Services"
            title="Complete Solutions for Hospitals, Healthcare & Businesses"
            subtitle="As a growing startup, we are committed to delivering reliable consultancy, compliance support, manpower solutions, medical equipment, and institutional services with a strong focus on quality, professionalism, and customer satisfaction."
          />

          <div className="grid gap-10">
            {SERVICES.map((s, i) => {
              const Icon = iconMap[s.icon];
              const reverse = i % 2 === 1;

              return (
                <div
                  key={s.slug}
                  className={`group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl ${
                    reverse ? "lg:flex-row-reverse" : ""
                  } flex flex-col lg:flex-row h-auto lg:h-[420px]`}
                >
                  {/* Image */}
                  <div className="relative h-[280px] w-full overflow-hidden lg:h-full lg:w-1/2">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840]/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#C7A05C] backdrop-blur">
                      <Icon size={14} />
                      Service {String(i + 1).padStart(2, "0")}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex w-full flex-col justify-center p-8 md:p-10 lg:w-1/2 lg:p-12">
                    <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-navy">
                      {s.title}
                    </h3>

                    <p className="mt-5 text-[16px] leading-8 text-slate-600">
                      {s.short}
                    </p>

                    <div className="mt-8">
                      <Link
                        to={s.to}
                        className="inline-flex items-center gap-2 rounded-full bg-[#C7A05C] px-6 py-3 font-semibold text-navy transition-all duration-300 hover:bg-gradient-to-r hover:from-[#0d1524] hover:via-[#131f34] hover:to-[#182840] hover:text-[#C7A05C]"
                      >
                        Learn More
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <HowWeWork />
      <CTA />
    </>
  );
}