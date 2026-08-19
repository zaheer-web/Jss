import { useEffect } from "react";
import HeroSlider from "../components/sections/HeroSlider.jsx";
import Stats from "../components/sections/Stats.jsx";
import ServicesPreview from "../components/sections/ServicesPreview.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";
import IndustriesStrip from "../components/sections/IndustriesStrip.jsx";
import HowWeWork from "../components/sections/HowWeWork.jsx";
import FeaturedProjects from "../components/sections/FeaturedProjects.jsx";
import Testimonials from "../components/sections/Testimonials.jsx";
import Clients from "../components/sections/Clients.jsx";
import DownloadProfile from "../components/sections/DownloadProfile.jsx";
import FAQ from "../components/sections/FAQ.jsx";
// import LatestUpdates from "../components/sections/LatestUpdates.jsx";
import CTA from "../components/sections/CTA.jsx";
import { HOME_FAQ } from "../utils/constants.js";
import img from '../img/About/o1.png'
import img1 from '../img/About/o2.png'
import img2 from '../img/About/o3.png'
import img3 from '../img/About/o4.png'
import img4 from '../img/About/o5.png'
import TeamGallery from "../components/sections/TeamGallery.jsx";
import MOC from "../components/sections/MOC.jsx";
import MOCVideo from "../components/sections/MOCVideo.jsx";
export default function Home() {
  useEffect(() => { document.title = "JSS — Protect. Care. Supply."; }, []);
  return (
    <>
      <HeroSlider />
      <Stats />
     <section className="section-y">
  <div className="container-x grid items-center gap-12 lg:grid-cols-2">
    <div>
      <div className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#C7A05C]">
        About Us
      </div>

      <h2 className="text-3xl font-extrabold text-[#192942] sm:text-4xl">
        Building Trust Through Quality & Professional Excellence
      </h2>

      <p className="mt-4 text-slate-600">
        <strong>Jiyalal Suraksha Solution Pvt. Ltd.</strong> is a growing
        startup dedicated to providing reliable healthcare consultancy, fire
        safety solutions, security & manpower services, medical equipment,
        hospital furniture, uniform & linen supply, and rice & pickle trading
        across India. We focus on delivering dependable services that meet the
        highest standards of quality, safety, and compliance.
      </p>

      <p className="mt-3 text-slate-600">
        Our mission is to become a trusted partner for hospitals, healthcare
        institutions, industries, corporate organizations, commercial
        establishments, and government sectors by offering practical solutions,
        transparent communication, timely execution, and dedicated customer
        support. Every service is tailored to meet our clients' unique
        requirements while maintaining professionalism, integrity, and long-term
        value.
      </p>
    </div>

    {/* Image grid */}
    <div className="grid h-[420px] grid-cols-3 gap-4">
      <img
        src={img}
        alt="About Jiyalal Suraksha Solution"
        className="col-span-1 row-span-2 h-full w-full rounded-2xl object-cover shadow-lg"
      />

      <img
        src={img1}
        alt="Healthcare Consultancy"
        className="col-span-1 h-full w-full rounded-2xl object-cover shadow-lg"
      />

      <img
        src={img2}
        alt="Fire Safety Services"
        className="col-span-1 h-full w-full rounded-2xl object-cover shadow-lg"
      />

      <img
        src={img3}
        alt="Medical Equipment"
        className="col-span-1 h-full w-full rounded-2xl object-cover shadow-lg"
      />

      <img
        src={img4}
        alt="Security & Manpower"
        className="col-span-1 h-full w-full rounded-2xl object-cover shadow-lg"
      />
    </div>
  </div>
</section>
<TeamGallery/>
<MOC/>
<MOCVideo/>
      <ServicesPreview />
      <WhyChooseUs />
      <IndustriesStrip />
      <HowWeWork />
      <FeaturedProjects />
      <Testimonials />
      <Clients />
      <DownloadProfile />
      <FAQ items={HOME_FAQ} />
      {/* <LatestUpdates /> */}
      <CTA />
    </>
  );
}