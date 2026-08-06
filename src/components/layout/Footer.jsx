import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import Logo from "../ui/Logo.jsx";
import { COMPANY, SERVICES, NAV_LINKS } from "../../utils/constants.js";
export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="h-12 w-auto sm:h-14 lg:h-20 xl:h-24" />
          <div className="mt-4">
            <div className="text-base font-extrabold">JIYALAL SURAKSHA</div>
            <div className="text-sm font-semibold text-gold">SOLUTIONS PVT LTD</div>
          </div>
          <p className="mt-4 text-sm italic text-white/70">
            <span className="text-gold">Delivering Excellence.</span>{" "}
            <span>Ensuring Safety.</span>{" "}
            <span className="text-gold">Enriching Lives.</span>
          </p>
         <div className="mt-6 flex gap-3">
  <a
    href="#"
    aria-label="Facebook"
    className="rounded-full bg-white/10 p-2 transition hover:bg-gold hover:text-navy"
  >
    <FaFacebookF size={16} />
  </a>

  <a
    href="#"
    aria-label="LinkedIn"
    className="rounded-full bg-white/10 p-2 transition hover:bg-gold hover:text-navy"
  >
    <FaLinkedinIn size={16} />
  </a>

  <a
    href="#"
    aria-label="Instagram"
    className="rounded-full bg-white/10 p-2 transition hover:bg-gold hover:text-navy"
  >
    <FaInstagram size={16} />
  </a>
</div>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-white/80">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold">{l.label}</Link>
              </li>
            ))}
            <li><Link to="/quote" className="hover:text-gold">Request a Quote</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">Our Services</h4>
          <ul className="space-y-2 text-sm text-white/80">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to={s.to} className="hover:text-gold">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-widest text-gold">Contact</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 text-gold shrink-0" /> {COMPANY.phone}</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 text-gold shrink-0" /> {COMPANY.email}</li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 text-gold shrink-0" /> {COMPANY.address}</li>
          </ul>
          <form
            onSubmit={(e) => { e.preventDefault(); e.currentTarget.reset(); alert("Subscribed!"); }}
            className="mt-5 flex overflow-hidden rounded-lg bg-white/10"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 bg-transparent px-3 py-2 text-sm placeholder:text-white/50 focus:outline-none"
            />
            <button className="flex items-center gap-1 bg-gold px-3 text-sm font-bold text-navy hover:bg-white">
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
