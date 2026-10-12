import logo from "../../assets/logo1 copy1.png";

export default function Logo({ className = "", showText = false }) {
  return (
    <div className="flex items-center gap-3">
      <img
        src={logo}
        alt="JIYALAL SURAKSHA SOLUTIONS"
        className={`object-contain ${className}`}
      />

      {showText && (
        <div className="leading-tight">
          <div className="font-display text-[15px] font-extrabold text-navy">
            JIYALAL SURAKSHA
          </div>
          <div className="text-[11px] font-semibold tracking-wider text-gold">
            SOLUTIONS PVT LTD
          </div>
        </div>
      )}
    </div>
  );
}