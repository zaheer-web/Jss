import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import SectionTitle from "../ui/SectionTitle.jsx";
import { TESTIMONIALS } from "../../utils/constants.js";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  return (
    <section className="section-y bg-[#192942]">
      <div className="container-x">
        <SectionTitle
          eyebrow="Client Testimonials"
          title="Trusted by Healthcare & Business Professionals"
          light
        />

        <div className="mx-auto max-w-3xl rounded-3xl bg-white/5 p-8 backdrop-blur ring-1 ring-white/10">
          <Quote className="mb-4 text-[#C7A05C]" size={40} />

          <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
            "{t.quote}"
          </p>

          <div className="mt-8 flex items-center justify-between">
            {/* Client Info */}
            <div className="flex items-center gap-4">
              {/* Avatar */}
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#C7A05C] text-2xl font-extrabold text-white shadow-lg">
                {t.name.charAt(0).toUpperCase()}
              </div>

              {/* Name & Role */}
              <div>
                <h4 className="text-lg font-bold text-white">
                  {t.name}
                </h4>

                <p className="text-sm text-white/70">
                  {t.role}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setI(
                    (n) =>
                      (n - 1 + TESTIMONIALS.length) %
                      TESTIMONIALS.length
                  )
                }
                className="rounded-full bg-white/10 p-2 text-white transition hover:bg-[#C7A05C] hover:text-[#192942]"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={() =>
                  setI((n) => (n + 1) % TESTIMONIALS.length)
                }
                className="rounded-full bg-white/10 p-2 text-white transition hover:bg-[#C7A05C] hover:text-[#192942]"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Indicators */}
          <div className="mt-8 flex justify-center gap-3">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={index}
                onClick={() => setI(index)}
                className={`h-3 w-3 rounded-full transition ${
                  index === i ? "bg-[#C7A05C]" : "bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}