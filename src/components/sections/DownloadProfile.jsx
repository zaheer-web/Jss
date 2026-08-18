import { Download, QrCode } from "lucide-react";

export default function DownloadProfile() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="relative grid overflow-hidden rounded-3xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] shadow-2xl lg:grid-cols-2">
          {/* faint corner accents to tie back into the navy/gold system, same as HeroSlider */}
          <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#192942]/5 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#C7A05C]/10 blur-2xl" />

          <div className="relative p-10 text-white">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#C7A05C]/40 bg-[#C7A05C]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[#C7A05C] sm:text-xs">
              <QrCode size={14} className="text-[#C7A05C]" /> Company Profile
            </div>
            <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Download Our Corporate Brochure
            </h3>
            <p className="mt-3 max-w-md text-sm text-white/80 sm:text-base">
              Every service line, every certification, every case study — assembled in a single 32-page PDF for your procurement and compliance teams.
            </p>
            <a
              href="#"
              className="btn-primary mt-6 justify-center text-sm text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524]"
            >
              <Download size={16} /> Download Profile (PDF)
            </a>
          </div>

          <div className="relative flex items-center justify-center bg-white p-10">
            <img
              alt="QR code"
              src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https%3A%2F%2Fwww.jsspl.co.in&color=07295D"
              className="rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}