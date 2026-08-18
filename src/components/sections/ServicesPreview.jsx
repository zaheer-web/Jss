import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flame,
  ShieldCheck,
  Stethoscope,
  Shirt,
  Wheat,
} from "lucide-react";
import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle.jsx";
import { SERVICES } from "../../utils/constants.js";

const iconMap = { Flame, ShieldCheck, Stethoscope, Shirt, Wheat };

export default function ServicesPreview() {
  return (
    <section className="section-y">
      <div className="container-x">
        <SectionTitle
          eyebrow="Our Services"
          title="Complete Healthcare, Fire Safety & Manpower Solutions"
          subtitle="As a growing startup, we deliver reliable consultancy, compliance, manpower, medical supply, and institutional support services across India with a strong commitment to quality, safety, and customer satisfaction."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon];

            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-elevated group overflow-hidden"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#192942]/90 to-transparent" />

                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#C7A05C] px-3 py-1 text-xs font-bold text-[#192942]">
                    <Icon size={14} />
                    {s.title.split(" ")[0]}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#192942]">
                    {s.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {s.short}
                  </p>

                  <Link
                    to={s.to}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#C7A05C] hover:gap-2"
                  >
                    Learn More <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            );
          })}

          {/* CTA CARD */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#192942] p-6 text-white shadow-xl">
            <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#C7A05C]/10" />

            <div className="relative">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#C7A05C] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#192942]">
                New Startup • Trusted Solutions
              </div>

              <h3 className="text-xl font-extrabold">
                Looking for Reliable Business Solutions?
              </h3>

              <p className="mt-2 text-sm text-white/80">
                Jiyalal Suraksha Solution Pvt. Ltd. is committed to delivering
                dependable Healthcare Consultancy, Fire Safety Services,
                Security & Manpower Solutions, Medical Equipment, Uniform &
                Linen Supply, Rice & Pickle Trading, and complete institutional
                support services. Our focus is on quality, compliance, timely
                execution, and building long-term relationships with clients
                across India.
              </p>
            </div>

            <Link
              to="/quote"
              className="relative mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#C7A05C] px-5 py-2.5 text-sm font-bold text-[#192942] transition hover:bg-white"
            >
              Request Consultation
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}