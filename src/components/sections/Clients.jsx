import SectionTitle from "../ui/SectionTitle.jsx";
import { CLIENTS } from "../../utils/constants.js";

export default function Clients() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Our Clients"
          title="Trusted by Leading Hospitals & Healthcare Institutions"
          subtitle="Over the years, we have successfully worked with reputed hospitals and healthcare organizations across India, delivering consultancy, compliance and healthcare support services."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CLIENTS.map((c) => (
            <div
              key={c}
              className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 px-4 text-center text-sm font-bold text-[#192942] transition duration-300 hover:border-[#C7A05C] hover:bg-[#C7A05C]/5 hover:shadow-md"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}