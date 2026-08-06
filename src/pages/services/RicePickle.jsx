import { useEffect } from "react";
import ServiceDetail from "../../components/sections/ServiceDetail.jsx";
import { SERVICE_DETAILS } from "../../data/services.js";
export default function RicePickle() {
  useEffect(() => { document.title = "Rice & Pickle Trading — JSS"; }, []);
  return <ServiceDetail data={SERVICE_DETAILS["rice-pickle"]} slug="rice-pickle" />;
}