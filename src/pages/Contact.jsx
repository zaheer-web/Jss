import { useEffect, useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import PageHero from "../components/sections/PageHero.jsx";
import SectionTitle from "../components/ui/SectionTitle.jsx";
import { COMPANY } from "../utils/constants.js";

const API_URL = import.meta.env.VITE_API_URL || "https://jiyalal-backend.onrender.com";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    subject: "General Enquiry",
    message: "",
  });

  useEffect(() => { document.title = "Contact — JSS"; }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Something went wrong. Please try again.");
      }

      setSent(true);
      setForm({ name: "", email: "", phone: "", company: "", subject: "General Enquiry", message: "" });
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Could not reach the server. Please check your connection and try again."
          : err.message
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
     <PageHero
  title="Contact Us"
  subtitle="Get in touch with Jiyalal Suraksha Solution Pvt. Ltd. for Hospital Registration, Fire NOC Consultancy, Medical Equipment, Security & Manpower and Healthcare Support Services."
  image="/ha-9.png"
  crumbs={[
    { label: "Home", to: "/" },
    { label: "Contact Us", to: "/contact" },
  ]}
/>
    <section className="section-y bg-slate-50">
  <div className="container-x">
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">
        Get In Touch
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
       Let's Discuss Your Requirements
      </h2>

      <p className="mt-3 text-slate-600">
       Whether you need healthcare consultancy, Fire NOC services, medical equipment, manpower solutions or institutional support, our experienced team is ready to assist you.
      </p>
    </div>

    <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
      {[
        {
          icon: Phone,
          title: "Call Us",
          body: COMPANY.phone,
          sub: "Call us for immediate assistance",
          href: `tel:${COMPANY.phone}`,
        },
        {
          icon: Mail,
          title: "Email Us",
          body: COMPANY.email,
          sub: "We'll respond as soon as possible",
          href: `mailto:${COMPANY.email}`,
        },
        {
          icon: MessageCircle,
          title: "WhatsApp",
          body: "Chat Now",
          sub: "Quick support from our team",
          href: `https://wa.me/${COMPANY.whatsapp}`,
        },
      ].map((c) => (
        <a
          key={c.title}
          href={c.href}
          target={c.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="card-elevated group relative block overflow-hidden p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          {/* Decorative Background */}
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#C7A05C]/10 transition-transform duration-300 group-hover:scale-150" />

          <div className="relative">
            <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] text-[#C7A05C] transition-colors duration-300 group-hover:bg-[#C7A05C] group-hover:text-navy group-hover:bg-none">
              <c.icon size={24} />
            </div>

            <div className="text-xs font-bold uppercase tracking-widest text-[#C7A05C]">
              {c.title}
            </div>

            <div className="mt-2 text-base font-semibold text-navy">
              {c.body}
            </div>

            <div className="mt-1 text-xs text-slate-500">
              {c.sub}
            </div>
          </div>
        </a>
      ))}
    </div>
  </div>
</section>



    <section className="section-y bg-white">
  <div className="container-x grid gap-8 lg:grid-cols-2">
    {/* LEFT: Form */}
    <div className="flex flex-col">
      <SectionTitle
eyebrow="Contact Form"
title="Request a Consultation"
center={false}
/>
      <form onSubmit={handleSubmit} className="flex flex-1 flex-col space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            required
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
          <input
            required
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Company"
            className="rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
          />
        </div>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
        >
         <option>General Enquiry</option>
<option>Hospital Registration Consultancy</option>
<option>Fire NOC & Fire Safety</option>
<option>Medical Equipment & Furniture</option>
<option>Security & Manpower Services</option>
<option>Uniform & Linen Services</option>
<option>Rice & Pickle Trading</option>
<option>Other Services</option>
        </select>
        <textarea
          rows={5}
          required
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          className="w-full flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm focus:border-[#C7A05C] focus:outline-none"
        />
        <button
          disabled={submitting}
          className="btn-primary text-[#C7A05C] !bg-gradient-to-r !from-[#0d1524] !via-[#131f34] !to-[#182840] border border-[#C7A05C]/40 hover:!from-[#131f34] hover:!via-[#182840] hover:!to-[#0d1524] disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send Message"}
        </button>
        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
        {sent && <p className="text-sm font-semibold text-green-600">Thank you for contacting us. Our team will get back to you as soon as possible.</p>}
      </form>
    </div>

    {/* RIGHT: Office Info */}
    <div className="flex flex-col">
      <SectionTitle eyebrow="Our Office" title="Our Office" center={false} />

      <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] p-6 text-white">
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#C7A05C]/10 blur-2xl" />
        <Clock className="relative mt-1 shrink-0 text-[#C7A05C]" />
        <div className="relative">
          <div className="font-bold">Working Hours</div>
          <p className="mt-1 text-sm text-white/85">Monday – Saturday</p>
        </div>
      </div>

      <div className="relative mt-4 flex items-start gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d1524] via-[#131f34] to-[#182840] p-6 text-white">
        <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[#C7A05C]/10 blur-2xl" />
        <MapPin className="relative mt-1 shrink-0 text-[#C7A05C]" />
        <div className="relative">
          <div className="font-bold">Registered Office</div>
          <p className="mt-1 text-sm text-white/85">{COMPANY.address}</p>
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-hidden rounded-2xl shadow-lg">
        <iframe
          title="Office map"
          src="https://www.google.com/maps?q=CBD+Belapur,+Navi+Mumbai&output=embed"
          loading="lazy"
          className="h-full min-h-[220px] w-full border-0"
        />
      </div>
    </div>
  </div>
</section>
    </>
  );
}