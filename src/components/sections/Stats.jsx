import { Users, Briefcase, Building2, Headphones, ShieldCheck } from "lucide-react";
import Counter from "../ui/Counter.jsx";
import { STATS } from "../../utils/constants.js";

const icons = [Users, Briefcase, Building2, Headphones, ShieldCheck];

export default function Stats() {
  return (
    <section className="relative -mt-10 z-10 hidden md:block ">
      <div className="container-x">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#C7A05C] p-4 shadow-2xl sm:gap-4 sm:p-6 md:grid-cols-5 md:gap-2 md:p-8">
          {STATS.map((s, i) => {
            const Icon = icons[i];
            return (
              <div
                key={i}
                className="flex items-center gap-2 border-white/10 pb-3 sm:gap-3 md:border-r md:pb-0 md:pr-4 md:last:border-r-0"
              >
                <div className="shrink-0 rounded-xl bg-[#192942]/15 p-2 text-[#192942] sm:p-3">
                  <Icon size={20} className="sm:hidden" />
                  <Icon size={26} className="hidden sm:block" />
                </div>
                <div className="min-w-0">
                  <div className="text-xl font-extrabold leading-tight text-white sm:text-2xl md:text-3xl">
                    <Counter to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="truncate text-[11px] font-medium text-white/70 sm:text-xs">
                    {s.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}