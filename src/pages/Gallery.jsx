import { useEffect, useState } from "react";
import PageHero from "../components/sections/PageHero.jsx";
import Lightbox from "../components/ui/Lightbox.jsx";

const CATS = [
  "All",
  "Fire Safety",
  "Security & Manpower",
  "Medical Equipment",
  "Uniform & Linen",
  "Rice & Pickle",
];

const IMAGES = [
  {
    cat: "Fire Safety",
    src: "/sa1.png",
   
  },
  {
    cat: "Fire Safety",
    src: "/sa2.png",
    
  },
  {
    cat: "Fire Safety",
    src: "/sa3.png",
  
  },

  {
    cat: "Security & Manpower",
    src: "/se1.png",
   
  },
  {
    cat: "Security & Manpower",
    src: "/se2.png",
    
  },
  {
    cat: "Security & Manpower",
    src: "/se3.png",
   
  },

  {
    cat: "Medical Equipment",
    src: "/ma1.png",
    
  },
  {
    cat: "Medical Equipment",
    src: "/ma2.png",
    
  },
  {
    cat: "Medical Equipment",
    src: "/ma5.png",
    
  },

  {
    cat: "Uniform & Linen",
    src: "/un1.png",
    
  },
  {
    cat: "Uniform & Linen",
    src: "/un2.png",
    
  },
  {
    cat: "Uniform & Linen",
    src: "/un3.png",
    
  },

  {
    cat: "Rice & Pickle",
    src: "/ra1.png",
  
  },
  {
    cat: "Rice & Pickle",
    src: "/ra2.png",
    
  },
  {
    cat: "Rice & Pickle",
    src: "/ra3.png",
    
  },
].map((im) => ({
  ...im,
  alt: im.caption,
}));

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState(-1);

  useEffect(() => {
    document.title =
      "Gallery | Jiyalal Suraksha Solution Pvt. Ltd.";
  }, []);

  const shown =
    cat === "All"
      ? IMAGES
      : IMAGES.filter((i) => i.cat === cat);

  return (
    <>
      <PageHero
        title="Our Gallery"
        subtitle="Explore our work across Fire Safety, Healthcare Consultancy, Medical Equipment, Security & Manpower, Uniform & Linen and Rice & Pickle Trading Services."
        image="/ha-6.png"
        crumbs={[
          { label: "Home", to: "/" },
          { label: "Gallery", to: "/gallery" },
        ]}
      />

     <section className="section-y">
        <div className="container-x">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  cat === c
                    ? "bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C] shadow-md"
                    : "bg-white text-navy hover:bg-[#C7A05C] hover:text-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((im, i) => (
              <button
                key={im.src}
                onClick={() => setIdx(i)}
                className="group overflow-hidden rounded-2xl shadow-md"
              >
                <div className="relative">
                  <img
                    src={im.src}
                    alt={im.alt}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1524]/80 via-[#131f34]/30 to-transparent opacity-0 transition group-hover:opacity-100" />

                  
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {idx >= 0 && (
        <Lightbox
          images={shown}
          index={idx}
          onClose={() => setIdx(-1)}
          onPrev={() =>
            setIdx((i) => (i - 1 + shown.length) % shown.length)
          }
          onNext={() =>
            setIdx((i) => (i + 1) % shown.length)
          }
        />
      )}
    </>
  );
}