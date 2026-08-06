import { Phone, Mail, MapPin, Hash } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { COMPANY } from "../../utils/constants.js";
export default function Topbar() {
  return (
    <div className="hidden bg-navy text-xs text-white lg:block">
      <div className="container-x flex items-center justify-between py-2">
        <div className="flex items-center gap-6">
          <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-2 hover:text-gold">
            <Phone size={14} /> {COMPANY.phone}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-gold">
            <Mail size={14} /> {COMPANY.email}
          </a>
          
          
        </div>
        <div className="flex items-center gap-3">
  <a href="#" aria-label="Facebook" className="hover:text-gold">
    <FaFacebookF size={16} />
  </a>

  <a href="#" aria-label="LinkedIn" className="hover:text-gold">
    <FaLinkedinIn size={16} />
  </a>

  <a href="#" aria-label="Instagram" className="hover:text-gold">
    <FaInstagram size={16} />
  </a>
</div>
      </div>
    </div>
  );
}