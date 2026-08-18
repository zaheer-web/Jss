import * as Icons from "lucide-react";
import SectionTitle from "../ui/SectionTitle.jsx";
import { INDUSTRIES } from "../../utils/constants.js";

export default function IndustriesStrip() {
  return (
    <section className="section-y bg-white">
      <div className="container-x">
        <SectionTitle
          eyebrow="Industries We Serve"
          title="Serving Diverse Industries Across India"
          subtitle="As a growing startup, we provide reliable consultancy, compliance, manpower, and institutional support services tailored to the unique requirements of businesses and organizations across multiple industries."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4">
          {INDUSTRIES.map((ind) => {
            const Icon = Icons[ind.icon] || Icons.Building;

            return (
              <div
                key={ind.name}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.name}
                    className="h-52 w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-5 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#192942] text-white shadow-lg">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-bold text-[#192942]">
                    {ind.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Professional consultancy and complete support services
                    tailored to the unique requirements of the{" "}
                    {ind.name.toLowerCase()} sector.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}