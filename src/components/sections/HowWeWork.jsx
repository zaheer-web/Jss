import {
  PhoneCall,
  ClipboardList,
  FileCheck2,
  Wrench,
  Repeat,
} from "lucide-react";
import SectionTitle from "../ui/SectionTitle.jsx";

const steps = [
  {
    icon: PhoneCall,
    title: "Consultation",
    desc: "We understand your requirements related to Hospital Registration, Fire NOC, Medical Consultancy, Security & Manpower Services.",
  },
  {
    icon: ClipboardList,
    title: "Site Assessment",
    desc: "Our experienced team visits your site, evaluates the requirements and prepares the most suitable solution for your organization.",
  },
  {
    icon: FileCheck2,
    title: "Documentation & Planning",
    desc: "We complete all necessary documentation, compliance formalities and provide a transparent proposal with complete project planning.",
  },
  {
    icon: Wrench,
    title: "Implementation",
    desc: "Our professionals execute the project efficiently, including consultancy, Fire Safety solutions, manpower deployment or medical equipment supply.",
  },
  {
    icon: Repeat,
    title: "Ongoing Support",
    desc: "We provide continuous assistance, compliance updates, maintenance support and dedicated customer service for long-term client satisfaction.",
  },
];

export default function HowWeWork() {
  return (
    <section className="section-y bg-bg">
      <div className="container-x">
        <SectionTitle
          eyebrow="Our Process"
          title="How We Deliver Our Services"
          subtitle="From initial consultation to project completion and ongoing support, our experienced team ensures every service is delivered with professionalism, quality and complete compliance."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <div
              key={i}
              className="relative rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#C7A05C] text-[#192942]">
                <s.icon size={22} />
              </div>

              <div className="text-xs font-bold text-[#C7A05C]">
                STEP {String(i + 1).padStart(2, "0")}
              </div>

              <h4 className="mt-1 text-base font-bold text-[#192942]">
                {s.title}
              </h4>

              <p className="mt-1 text-xs text-slate-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}