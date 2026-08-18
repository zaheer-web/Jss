export default function SectionTitle({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <div className={`${center ? "mx-auto max-w-2xl text-center" : ""} mb-12`}>
      {eyebrow && (
        <div className={`mb-3 text-xs font-bold uppercase tracking-[0.3em] ${light ? "text-[#C7A05C]" : "text-[#C7A05C]"}`}>
          — {eyebrow} —
        </div>
      )}
      <h2 className={`text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-[#192942]"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base ${light ? "text-white/80" : "text-slate-600"}`}>{subtitle}</p>
      )}
      <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#C7A05C]" />
    </div>
  );
}