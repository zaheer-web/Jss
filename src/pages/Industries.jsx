import { useEffect } from "react";
import * as Icons from "lucide-react";
import PageHero from "../components/sections/PageHero.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import CTA from "../components/sections/CTA.jsx";
import { INDUSTRIES } from "../utils/constants.js";

export default function Industries() {
  useEffect(() => {
    document.title =
      "Industries We Serve | Jiyalal Suraksha Solution Pvt. Ltd.";
  }, []);

  return (
    <>
      <PageHero
        title="Industries We Serve"
        subtitle="Providing trusted healthcare consultancy, Fire Safety, Security & Manpower, Medical Equipment and institutional support services for diverse industries across India."
        image="/ha-4.jpeg"
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Industries", to: "/industries" },
        ]}
      />

    <section className="section-y">
  <div className="container-x">
    <SectionTitle
      eyebrow="Industries"
      title="Serving Multiple Industries with Reliable Solutions"
      subtitle="As a growing startup, Jiyalal Suraksha Solution Pvt. Ltd. is committed to delivering dependable consultancy, compliance, manpower, healthcare, and institutional support services tailored to the needs of diverse industries across India."
    />

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {INDUSTRIES.map((ind) => {
        const Icon = Icons[ind.icon] || Icons.Building;

        return (
          <div
            key={ind.name}
            className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C]">
              <Icon size={26} />
            </div>

            <h3 className="text-lg font-bold text-navy">
              {ind.name}
            </h3>

            <p className="mt-2 text-sm leading-7 text-slate-600">
              {ind.desc}
            </p>
          </div>
        );
      })}
    </div>
  </div>
</section>

      <CTA />
    </>
  );
}