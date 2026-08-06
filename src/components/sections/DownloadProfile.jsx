import { Download, QrCode } from "lucide-react";
export default function DownloadProfile() {
  return (
    <section className="section-y">
      <div className="container-x">
        <div className="grid overflow-hidden rounded-3xl bg-navy shadow-2xl lg:grid-cols-2">
          <div className="p-10 text-white">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold">
              <QrCode size={14} /> Company Profile
            </div>
            <h3 className="text-3xl font-extrabold sm:text-4xl">Download Our Corporate Brochure</h3>
            <p className="mt-3 max-w-md text-white/80">
              Every service line, every certification, every case study — assembled in a single 32-page PDF for your procurement and compliance teams.
            </p>
            <a href="#" className="btn-primary mt-6">
              <Download size={16} /> Download Profile (PDF)
            </a>
          </div>
          <div className="flex items-center justify-center bg-white p-10">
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