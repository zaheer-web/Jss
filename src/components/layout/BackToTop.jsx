import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 rounded-full bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] p-3 text-[#C7A05C] shadow-lg transition hover:text-white"
    >
      <ArrowUp size={20} />
    </button>
  );
}