import Logo from "../ui/Logo.jsx";
export default function Loader() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy">
      <div className="animate-pulse">
       <Logo className="h-12 w-auto sm:h-14 lg:h-20 xl:h-24" />
      </div>
      <div className="mt-8 flex items-center gap-2">
        <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-0.3s]"></span>
        <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:-0.15s]"></span>
        <span className="h-2 w-2 animate-bounce rounded-full bg-gold"></span>
      </div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
        Protect · Care · Supply
      </p>
    </div>
  );
}
