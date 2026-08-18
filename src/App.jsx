import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Loader from "./components/layout/Loader.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Industries from "./pages/Industries.jsx";
import Gallery from "./pages/Gallery.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import RequestQuote from "./pages/RequestQuote.jsx";
import NotFound from "./pages/NotFound.jsx";
import FireSafety from "./pages/services/FireSafety.jsx";
import SecurityManpower from "./pages/services/SecurityManpower.jsx";
import RicePickle from "./pages/services/RicePickle.jsx";
import MedicalEquipment from "./pages/services/MedicalEquipment.jsx";
import UniformLinen from "./pages/services/UniformLinen.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);
  if (loading) return <Loader />;
  return (
    <Routes>
      {/* Admin dashboard — standalone, no navbar/footer. Both Quote
          Requests and Contact Enquiries are tabs inside Dashboard.jsx. */}
      <Route path="/admin" element={<Dashboard />} />

      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/fire-safety" element={<FireSafety />} />
        <Route path="/services/security-manpower" element={<SecurityManpower />} />
        <Route path="/services/rice-pickle" element={<RicePickle />} />
        <Route path="/services/medical-equipment" element={<MedicalEquipment />} />
        <Route path="/services/uniform-linen" element={<UniformLinen />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quote" element={<RequestQuote />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}