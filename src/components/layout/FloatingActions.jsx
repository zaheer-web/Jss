import { Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "../../utils/constants.js";

export default function FloatingActions() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${COMPANY.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition hover:scale-110"
      >
        <MessageCircle size={22} />
      </a>
      <a
        href={`tel:${COMPANY.phone}`}
        aria-label="Call"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C7A05C] text-navy shadow-lg transition hover:scale-110 hover:bg-gradient-to-r hover:from-[#0d1524] hover:via-[#131f34] hover:to-[#182840] hover:text-[#C7A05C]"
      >
        <Phone size={20} />
      </a>
    </div>
  );
}