import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Accordion({ items = [] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-xl border bg-white shadow-sm transition-colors ${
              isOpen ? "border-[#C7A05C]/50" : "border-slate-200"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-semibold text-navy sm:text-base">{it.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-colors ${
                  isOpen
                    ? "bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C]"
                    : "bg-navy"
                }`}
              >
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}