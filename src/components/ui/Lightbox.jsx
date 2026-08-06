import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";
export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const on = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", on);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", on);
      document.body.style.overflow = "";
    };
  }, [onClose, onPrev, onNext]);
  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/90 p-4">
      <button onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-gold hover:text-navy">
        <X />
      </button>
      <button onClick={onPrev} className="absolute left-4 rounded-full bg-white/10 p-2 text-white hover:bg-gold hover:text-navy">
        <ChevronLeft />
      </button>
      <img src={images[index].src} alt={images[index].alt} className="max-h-[85vh] max-w-full rounded-lg object-contain" />
      <button onClick={onNext} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-gold hover:text-navy">
        <ChevronRight />
      </button>
      <p className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1 text-sm text-white">
        {images[index].caption} · {index + 1} / {images.length}
      </p>
    </div>
  );
}