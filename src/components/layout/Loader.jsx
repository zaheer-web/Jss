import Logo from "../ui/Logo.jsx";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840]">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />

      <div className="relative animate-pulse">
       <Logo className="h-12 w-auto sm:h-14 lg:h-20 xl:h-24" />
      </div>
      <div className="relative mt-8 flex items-center gap-2">
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#C7A05C] [animation-delay:-0.3s]"></span>
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#C7A05C] [animation-delay:-0.15s]"></span>
        <span className="h-2 w-2 animate-bounce rounded-full bg-[#C7A05C]"></span>
      </div>
      <p className="relative mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-[#C7A05C]">
        Protect · Care · Supply
      </p>
    </div>
  );
}