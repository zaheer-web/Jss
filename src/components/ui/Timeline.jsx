export default function Timeline({ steps = [] }) {
  return (
    <ol className="relative mx-auto max-w-4xl space-y-6 border-l-2 border-dashed border-gold pl-8">
      {steps.map((s, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[41px] flex h-8 w-8 items-center justify-center rounded-full bg-navy text-xs font-bold text-gold ring-4 ring-bg">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h4 className="text-lg font-bold text-navy">{s.title}</h4>
          <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}